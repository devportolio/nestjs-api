import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto, UpdateRoleDto } from './role.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { Role } from './role.entity';

@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiTags('Roles')
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @ApiResponse({
    status: 200,
    description: 'Roles',
    type: [Role],
  })
  @Get()
  async findAll(): Promise<Role[]> {
    return await this.roleService.findAll();
  }

  @ApiResponse({
    status: 200,
    description: 'Role',
    type: Role,
  })
  @ApiParam({ name: 'id', type: 'number', description: 'Role Id' })
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Role> {
    const role = await this.roleService.findOne(id);

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  @ApiResponse({
    status: 201,
    description: 'Created role',
    type: Role,
  })
  @ApiBody({
    description: 'New role',
    type: CreateRoleDto,
  })
  @Post()
  async create(@Body() createRoleDto: CreateRoleDto): Promise<Role> {
    return await this.roleService.create(createRoleDto);
  }

  @ApiResponse({
    status: 204,
    description: 'Update status',
    type: Boolean,
  })
  @ApiBody({
    description: 'Current role',
    type: CreateRoleDto,
  })
  @ApiParam({ name: 'id', type: 'number', description: 'Role Id' })
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateRoleDto: UpdateRoleDto,
  ): Promise<boolean> {
    return await this.roleService.update(id, updateRoleDto);
  }

  @ApiResponse({
    status: 204,
    description: 'Delete status',
    type: Boolean,
  })
  @ApiParam({ name: 'id', type: 'number', description: 'Role Id' })
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<boolean> {
    return await this.roleService.remove(id);
  }
}
