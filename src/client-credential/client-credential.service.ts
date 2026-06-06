import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientCredential } from './client-credential.entity';
import { CreateClientCredentialDto } from './client-credential.dto';
import { User } from '../user/user.entity';

@Injectable()
export class ClientCredentialService {
  constructor(
    @InjectRepository(ClientCredential)
    private readonly clientCredentialRepository: Repository<ClientCredential>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(
    createClientCredentialDto: CreateClientCredentialDto,
    userId?: number,
  ): Promise<ClientCredential> {
    let clientCredential: Partial<ClientCredential> = {
      ...createClientCredentialDto,
    };

    if (
      await this.clientCredentialRepository.findOneBy({
        api_key: clientCredential.api_key,
      })
    ) {
      throw new UnprocessableEntityException(
        'Client credential api_key already exists',
      );
    }

    if (!isNaN(userId)) {
      const user = await this.userRepository.findOneById(userId);

      console.log(user);
      if (!user) {
        throw new UnprocessableEntityException(
          `User with id '${userId}' not found`,
        );
      }

      clientCredential = { ...clientCredential, user };
    }

    return await this.clientCredentialRepository.save(clientCredential);
  }

  async isFoundAndActive(apiKey: string): Promise<boolean> {
    return !!(await this.clientCredentialRepository.findOneBy({
      api_key: apiKey,
      is_disabled: false,
    }));
  }

  async findAll(): Promise<ClientCredential[]> {
    return await this.clientCredentialRepository.find();
  }

  async deleteOne(id: number): Promise<boolean> {
    const result = await this.clientCredentialRepository.delete(id);
    return result.affected > 0;
  }
}
