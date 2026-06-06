import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, Validate } from 'class-validator';
import { UniqueCustomerSiteName } from '../custom-validators/unique-customer-site-name';

export class SiteRecord {
  @IsNotEmpty()
  @ApiProperty({ description: 'Site name' })
  site_name: string;

  @ApiProperty({ description: 'Description', required: false })
  description?: string;

  @ApiProperty({ description: 'Address line 1', required: false })
  address_line_1?: string;

  @ApiProperty({ description: 'Address line 2', required: false })
  address_line_2?: string;

  @ApiProperty({ description: 'Post code', required: false })
  postal_code?: string;

  @ApiProperty({ description: 'City', required: false })
  city?: string;

  @ApiProperty({ description: 'Country', required: false })
  country?: string;
}

export class CustomerSiteDto {
  @Validate(UniqueCustomerSiteName)
  @IsNotEmpty()
  @ApiProperty({ description: 'Site name' })
  site_name: string;

  @ApiProperty({ description: 'Description', required: false })
  description?: string;

  @ApiProperty({ description: 'Country', required: false })
  country?: string;

  @ApiProperty({ description: 'Address line 1', required: false })
  address_line_1?: string;

  @ApiProperty({ description: 'Address line 2', required: false })
  address_line_2?: string;

  @ApiProperty({ description: 'Post code', required: false })
  postal_code?: string;

  @ApiProperty({ description: 'City', required: false })
  city?: string;

  @ApiProperty({ description: 'Additional tags', required: false })
  additional_tags?: object;
}
