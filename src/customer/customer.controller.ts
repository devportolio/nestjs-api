import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  NotFoundException,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import {
  CreateCustomerDto,
  CustomerRecord,
  GetOneCustomerQuery,
} from './customer.dto';
import { CustomerService } from './customer.service';
import { AuthGuard } from '@nestjs/passport';
import { AuthUser } from '../shared/decorators/auth-user.decorator';
import { User } from './../user/user.entity';

@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiTags('Customers')
@Controller()
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @ApiResponse({ type: CustomerRecord, isArray: true, status: 200 })
  @Get('customers')
  getAll(@AuthUser() user: User): Promise<CustomerRecord[]> {
    try {
      return this.customerService.all(user);
    } catch (e) {
      throw new HttpException(
        `Error in retrieval: ${e.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @ApiResponse({
    status: 201,
    description: 'Created customer',
    type: CustomerRecord,
  })
  @ApiBody({
    description: 'Customer',
    type: CreateCustomerDto,
  })
  @Post('customers')
  createCustomer(
    @Body() customerDto: CreateCustomerDto,
  ): Promise<CustomerRecord> {
    try {
      return this.customerService.createCustomer(customerDto);
    } catch (e) {
      throw new HttpException(
        `Error in retrieval: ${e.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @ApiResponse({ type: CustomerRecord })
  @Get('customer')
  @ApiQuery({
    type: 'string',
    name: 'customer_id',
    description: 'Customer id',
  })
  async getOne(
    @AuthUser() user: User,
    @Query() query: GetOneCustomerQuery,
  ): Promise<CustomerRecord> {
    const customer = await this.customerService.one(user, query.customer_id);

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }
}
