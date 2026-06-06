import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './role.entity';
import { CreateRoleDto, UpdateRoleDto } from './role.dto';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async findAll(): Promise<Role[]> {
    return await this.roleRepository.find();
  }

  async findOne(id: string) {
    return await this.roleRepository.findOneBy({ id });
  }

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    if (await this.findRoleByName(createRoleDto.role_name)) {
      throw new UnprocessableEntityException('Role already exists');
    }

    return await this.roleRepository.save(createRoleDto);
  }

  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<boolean> {
    if (await this.findRoleByName(updateRoleDto.role_name)) {
      throw new UnprocessableEntityException('Role already exists');
    }

    const role = await this.roleRepository.update(id, updateRoleDto);
    return role.affected > 0;
  }

  async remove(id: string): Promise<boolean> {
    const role = await this.roleRepository.delete(id);
    return role.affected > 0;
  }

  async findRoleByName(roleName: string): Promise<Role> {
    return await this.roleRepository.findOneBy({ role_name: roleName });
  }
}
