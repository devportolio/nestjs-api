import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import {
  AssetTypes,
  AvailableMarketAreas,
  TradeableMarkets,
} from './asset.enum';

export class SiteAssetQuery {
  @IsNotEmpty()
  @ApiProperty({ description: 'Site Id' })
  site_id: string;
}

export class AssetQuery {
  @IsNotEmpty()
  @ApiProperty({ description: 'Asset Id' })
  asset_id: string;
}

export class AssetSpecificationsQuery {
  @IsNotEmpty()
  @ApiProperty({ description: 'Asset Id' })
  asset_id: string;
}

export class AssetSpecificationQuery {
  @IsNotEmpty()
  @ApiProperty({ description: 'Asset Id' })
  asset_id: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Asset specification Id' })
  specification_id: number;
}

export class CreateAssetSpecificationQuery {
  @IsNotEmpty()
  @ApiProperty({ description: 'Asset Id' })
  asset_id: string;
}

export class CreateAssetSpecificationDto {
  @IsNotEmpty()
  @ApiProperty()
  manufacturer: string;

  @IsNotEmpty()
  @ApiProperty()
  rated_power_kw: number;

  @IsNotEmpty()
  @ApiProperty()
  rated_capacity_kwh: number;

  @IsNotEmpty()
  @ApiProperty()
  rated_cycles: number;

  @IsNotEmpty()
  @ApiProperty()
  discharging_efficiency: number;

  @IsNotEmpty()
  @ApiProperty({
    enum: TradeableMarkets,
    isArray: true,
  })
  available_markets: TradeableMarkets[];

  @IsNotEmpty()
  @ApiProperty()
  site_grid_conn_limit: number;

  @ApiProperty({ nullable: true })
  asset_metadata?: string;

  @ApiProperty({ nullable: true })
  inverter_metadata?: string;
}

export class CreateAssetForCustomerSiteQuery {
  @IsNotEmpty()
  @ApiProperty({ description: 'Customer id' })
  customer_id: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Customer site id' })
  customer_site_id: string;
}

export class CreateAssetForCustomerSiteDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Display name' })
  display_name: string;

  @IsNotEmpty()
  @ApiProperty({
    description: 'Price Area',
    enum: [AvailableMarketAreas],
    isArray: true,
  })
  price_area: string[];

  @IsNotEmpty()
  @ApiProperty({ description: 'Can Control' })
  can_control: boolean;

  @IsNotEmpty()
  @ApiProperty({
    description: 'Device Category',
    enum: AssetTypes,
    isArray: false,
  })
  device_category: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Control plane' })
  control_plane: string;

  @ApiProperty({ description: 'External id', nullable: true })
  external_id?: string;

  @ApiProperty({ description: 'Device supplier', nullable: true })
  device_supplier?: string;

  @IsNotEmpty()
  @ApiProperty()
  tenant: string;
}
