import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import {
  CreateLocalUserDto,
  CreateUserDto,
  CreateUserForCustomerDto,
  UserProfileResponse,
} from './user.dto';
import { CognitoService } from '../cognito/cognito.service';
import { CognitoUserDto } from '../cognito/cognito.dto';
import { Customer } from '../customer/customer.entity';
import { Role } from '../role/role.entity';
import { UserRole } from './user.enum';

export const DEFAULT_TENANT = 'Greentech';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    private readonly cognitoService: CognitoService,
  ) {}

  async profile(userId: string): Promise<UserProfileResponse> {
    return await this.userRepository.findOne({
      where: { userId },
      select: ['emailAddress', 'userId', 'isDisabled', 'isSuperuser'],
    });
  }

  async createUserForCustomer(
    customerId: string,
    userRole: string,
    userForCustomerDto: CreateUserForCustomerDto,
  ): Promise<User> {
    const customer = await this.customerRepository.findOneBy({
      id: customerId,
    });

    // Check customer exists
    if (!customer) {
      throw new UnprocessableEntityException('Customer not found');
    }

    const role = await this.roleRepository.findOneBy({ role_name: userRole });

    // Check if role exists
    if (!role) {
      throw new UnprocessableEntityException('Role not found');
    }

    const createdUser = await this.createLocalAndCognitoUser(
      userForCustomerDto,
    );

    // Associate role to a user
    await this.addRole(createdUser.userId, role.role_name);

    // Associate user to a customer
    await this.addCustomer(createdUser.userId, customer.id);

    // Refresh
    return await this.userRepository.save(createdUser);
  }

  async isCustomerNotFound(customerId: string): Promise<boolean> {
    return !(await this.customerRepository.findOneBy({ id: customerId }));
  }

  async getCustomerUsers(customerId: string): Promise<User[]> {
    const customer = await this.customerRepository.findOne({
      where: { id: customerId },
      relations: ['users'],
    });

    return customer.users;
  }

  async getUserByUserId(userId: string, withRole = false): Promise<User> {
    return await this.userRepository.findOne({
      where: { userId },
      relations: withRole ? ['roles', 'customers'] : [],
    });
  }

  async createLocalUser(createLocalUserDto: CreateLocalUserDto): Promise<User> {
    return await this.userRepository.save(createLocalUserDto);
  }

  async addRole(userId: string, roleName: string): Promise<User> {
    const user = await this.getUserByUserId(userId);
    const role = await this.roleRepository.findOneBy({ role_name: roleName });

    if (!user) {
      throw new UnprocessableEntityException('User not found');
    }

    if (role && user) {
      await this.userRepository
        .createQueryBuilder()
        .relation(User, 'roles')
        .of(user)
        .add(role);
    }

    return await this.userRepository.save(user);
  }

  async addCustomer(userId: string, customerId: string): Promise<User> {
    const user = await this.getUserByUserId(userId);
    const customer = await this.customerRepository.findOneBy({
      id: customerId,
    });

    if (!user) {
      throw new UnprocessableEntityException('User not found');
    }

    if (customer && user) {
      await this.userRepository
        .createQueryBuilder()
        .relation(User, 'customers')
        .of(user)
        .add(customer);
    }

    return await this.userRepository.save(user);
  }

  async addAdminRole(userId: string): Promise<User> {
    let adminRole = await this.roleRepository.findOneBy({
      role_name: UserRole.Administrator,
    });

    if (!adminRole) {
      adminRole = await this.roleRepository.save({
        role_name: UserRole.Administrator,
      });
    }

    return await this.addRole(userId, adminRole.role_name);
  }

  async createLocalAndCognitoUser(createUserDto: CreateUserDto): Promise<User> {
    // create cognito user
    const cognitoUser: CognitoUserDto = {
      email: createUserDto.emailAddress,
      given_name: createUserDto.given_name,
      family_name: createUserDto.family_name,
      password: createUserDto.password,
    };

    let newCognitoUser;

    try {
      // Create user in cognito
      newCognitoUser = await this.cognitoService.createUser(cognitoUser);
    } catch (e) {
      throw new UnprocessableEntityException(e.message);
    }

    const localUser: CreateLocalUserDto = {
      given_name: createUserDto.given_name,
      family_name: createUserDto.family_name,
      userId: newCognitoUser.userSub,
      tenant: DEFAULT_TENANT,
      emailAddress: createUserDto.emailAddress,
    };

    // Create local user
    return await this.createLocalUser(localUser);
  }
}
