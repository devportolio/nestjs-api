import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ClientCredentialService } from './client-credential.service';
import { ClientCredential } from './client-credential.entity';
import {
  CreateClientCredentialDto,
  CreateClientCredentialQuery,
} from './client-credential.dto';

@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiTags('Client Credentials')
@Controller('client-credentials')
export class ClientCredentialController {
  constructor(
    private readonly clientCredentialService: ClientCredentialService,
  ) {}

  @ApiResponse({
    status: 201,
    description: 'Created client credential',
    type: ClientCredential,
  })
  @ApiBody({
    description: 'New client credential',
    type: CreateClientCredentialDto,
  })
  @Post()
  async create(
    @Body() createClientCredentialDto: CreateClientCredentialDto,
    @Query() query: CreateClientCredentialQuery,
  ): Promise<ClientCredential> {
    return await this.clientCredentialService.create(
      createClientCredentialDto,
      query?.user_id || null,
    );
  }

  @ApiResponse({
    status: 200,
    description: 'List of client credentials',
    type: ClientCredential,
    isArray: true,
  })
  @Get()
  async get(): Promise<ClientCredential[]> {
    return await this.clientCredentialService.findAll();
  }

  @ApiParam({
    name: 'id',
    description: 'Client credential ID',
  })
  @ApiResponse({
    status: 202,
    description: 'Delete client credential status',
    type: Boolean,
  })
  @Delete(':id')
  async delete(@Param('id') id: number): Promise<boolean> {
    return await this.clientCredentialService.deleteOne(id);
  }
}
