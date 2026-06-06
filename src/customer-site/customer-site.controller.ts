import {
  Body,
  Controller,
  Get,
  HttpException,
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
import { CustomerSiteDto, SiteRecord } from './customer-site.dto';
import {
  CreateSiteCustomerQuery,
  GetCustomerSitesQuery,
  GetSiteCustomerQuery,
} from '../customer/customer.dto';
import { CustomerSiteService } from './customer-site.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiTags('Customer Sites')
@Controller()
export class CustomerSiteController {
  constructor(private readonly customerSiteService: CustomerSiteService) {}

  @ApiResponse({
    status: 200,
    description: 'All customer sites',
    type: SiteRecord,
    isArray: true,
  })
  @ApiQuery({
    type: 'string',
    name: 'customer_id',
    description: 'Customer id',
  })
  @Get('sites')
  async sites(@Query() query: GetCustomerSitesQuery): Promise<SiteRecord[]> {
    if (await this.customerSiteService.isCustomerNotFound(query.customer_id)) {
      throw new NotFoundException('Customer not found');
    }

    return await this.customerSiteService.customerSites(query.customer_id);
  }

  @ApiResponse({
    status: 200,
    description: 'Site customer',
    type: SiteRecord,
    isArray: false,
  })
  @ApiQuery({
    type: 'string',
    name: 'customer_id',
    description: 'Customer id',
  })
  @ApiQuery({
    type: 'string',
    name: 'site_id',
    description: 'Site id',
  })
  @Get('site')
  async site(@Query() query: GetSiteCustomerQuery): Promise<SiteRecord> {
    if (await this.customerSiteService.isCustomerNotFound(query.customer_id)) {
      throw new NotFoundException('Customer not found');
    }

    const customerSite = await this.customerSiteService.siteCustomer(
      query.customer_id,
      query.site_id,
    );

    if (!customerSite) {
      throw new NotFoundException('Site not found');
    }

    return customerSite;
  }

  @ApiResponse({
    status: 201,
    description: 'Created customer site',
    type: SiteRecord,
  })
  @ApiQuery({
    type: 'string',
    name: 'customer_id',
    description: 'Customer id',
  })
  @ApiBody({
    description: 'Customer',
    type: CustomerSiteDto,
  })
  @Post('site')
  async createSiteForCustomer(
    @Query() query: CreateSiteCustomerQuery,
    @Body() siteCustomerDto: CustomerSiteDto,
  ): Promise<SiteRecord> {
    if (await this.customerSiteService.isCustomerNotFound(query.customer_id)) {
      throw new NotFoundException('Customer not found');
    }

    try {
      return this.customerSiteService.createSiteForCustomer(
        query.customer_id,
        siteCustomerDto,
      );
    } catch (e) {
      throw new HttpException(e.message, e.string);
    }
  }
}
