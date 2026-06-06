import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID, Validate } from 'class-validator';
import { UniqueCustomerName } from '../custom-validators/unique-customer-name';

export class CustomerRecord {
  @ApiProperty({ description: 'ID' })
  id: string;

  @ApiProperty({ description: 'Customer name' })
  customer_name: string;

  @ApiPropertyOptional({ description: 'Country' })
  country?: string;

  @ApiPropertyOptional({ description: 'Address line 1' })
  address_line_1?: string;

  @ApiPropertyOptional({ description: 'Address line 2' })
  address_line_2?: string;

  @ApiPropertyOptional({ description: 'Post code' })
  postal_code?: string;

  @ApiPropertyOptional({ description: 'City' })
  city?: string;
}

export class GetOneCustomerQuery {
  @IsUUID()
  customer_id: string;
}

export class GetCustomerSitesQuery {
  @IsUUID()
  @IsNotEmpty({ message: 'Customer id in query is required' })
  customer_id: string;
}

export class GetSiteCustomerQuery {
  @IsUUID()
  @IsNotEmpty({ message: 'Customer id in query is required' })
  customer_id: string;

  @IsUUID()
  @IsNotEmpty({ message: 'Site id in query is required' })
  site_id: string;
}

export class CreateSiteCustomerQuery {
  @IsUUID()
  @IsNotEmpty({ message: 'Customer id in query is required' })
  customer_id: string;
}

export class CreateCustomerDto {
  @IsNotEmpty()
  @Validate(UniqueCustomerName)
  @ApiProperty()
  customer_name: string;

  @ApiPropertyOptional()
  country?: string;

  @ApiPropertyOptional()
  address_line_1?: string;

  @ApiPropertyOptional()
  address_line_2?: string;

  @ApiPropertyOptional()
  postal_code?: string;

  @ApiPropertyOptional()
  city?: string;

  @ApiPropertyOptional()
  additional_tags?: object;
}
