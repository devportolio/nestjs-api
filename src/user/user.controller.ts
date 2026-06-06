import {
  Body,
  Controller,
  Get,
  HttpException,
  NotFoundException,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  CreateUserForCustomerDto,
  CreateUserForCustomerQuery,
  GetCustomerUsersQuery,
  UserProfileResponse,
} from './user.dto';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { User } from './user.entity';

@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiTags('Users')
@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiResponse({
    status: 200,
    description: 'User Profile',
    type: UserProfileResponse,
  })
  @ApiParam({
    type: 'string',
    name: 'id',
    description: 'User id',
  })
  @Get('users/:id/profile')
  async profile(@Param() { id }: any): Promise<UserProfileResponse> {
    const profile = await this.userService.profile(id);

    if (!profile) {
      throw new NotFoundException('User profile not found');
    }

    return profile;
  }

  @ApiResponse({
    status: 201,
    description: 'Created user id',
    type: Number,
  })
  @ApiBody({
    description: 'User for customer',
    type: CreateUserForCustomerDto,
  })
  @ApiQuery({
    type: 'string',
    name: 'customer_id',
    description: 'Customer id',
  })
  @Post('users')
  async createUserForCustomer(
    @Query() query: CreateUserForCustomerQuery,
    @Body() userForCustomerDto: CreateUserForCustomerDto,
  ): Promise<number> {
    try {
      const user = await this.userService.createUserForCustomer(
        query.customer_id,
        query.user_role,
        userForCustomerDto,
      );
      return user.id;
    } catch (e) {
      throw new HttpException(e.message, e.status);
    }
  }

  @ApiResponse({
    status: 200,
    description: 'Customer users',
    type: User,
    isArray: true,
  })
  @ApiQuery({
    type: 'string',
    name: 'customer_id',
    description: 'Customer id',
  })
  @Get('users')
  async getCustomerUsers(
    @Query() query: GetCustomerUsersQuery,
  ): Promise<User[]> {
    if (await this.userService.isCustomerNotFound(query.customer_id)) {
      throw new NotFoundException('Customer not found');
    }

    return await this.userService.getCustomerUsers(query.customer_id);
  }
}
