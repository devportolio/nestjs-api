import {
  Body,
  Controller,
  Get,
  HttpException,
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
import { AssetService } from './asset.service';
import {
  AssetQuery,
  AssetSpecificationQuery,
  AssetSpecificationsQuery,
  CreateAssetForCustomerSiteDto,
  CreateAssetForCustomerSiteQuery,
  CreateAssetSpecificationDto,
  CreateAssetSpecificationQuery,
  SiteAssetQuery,
} from './asset.dto';
import { AssetRegistry } from './asset-registry.entity';
import { AssetSpecification } from './asset-specification.entity';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
@ApiTags('Asset')
@Controller()
export class AssetController {
  constructor(private readonly assetService: AssetService) {}

  @ApiResponse({
    description: 'Site asset',
    type: [AssetRegistry],
  })
  @ApiQuery({ name: 'site_id', type: 'string', description: 'Site Id' })
  @Get('assets')
  async getSiteAsset(@Query() query: SiteAssetQuery): Promise<AssetRegistry[]> {
    return await this.assetService.siteAsset(query.site_id);
  }

  @ApiResponse({
    description: 'Asset by id',
    type: AssetRegistry,
  })
  @ApiQuery({ name: 'asset_id', type: 'string', description: 'Asset Id' })
  @Get('asset')
  async getAsset(@Query() query: AssetQuery): Promise<AssetRegistry> {
    return await this.assetService.asset(query.asset_id);
  }

  @ApiResponse({
    description: 'Asset specifications',
    type: [AssetSpecification],
  })
  @ApiQuery({ name: 'asset_id', type: 'number', description: 'Asset Id' })
  @Get('asset_specifications')
  async getAssetSpecifications(
    @Query() query: AssetSpecificationsQuery,
  ): Promise<AssetSpecification[]> {
    return await this.assetService.assetSpecifications(query.asset_id);
  }

  @ApiResponse({
    description: 'Asset specification',
    type: AssetSpecification,
    status: 200,
  })
  @ApiQuery({ name: 'asset_id', type: 'string', description: 'Asset Id' })
  @ApiQuery({
    name: 'specification_id',
    type: 'number',
    description: 'Specification Id',
  })
  @Get('asset_specification')
  async getAssetSpecification(
    @Query() query: AssetSpecificationQuery,
  ): Promise<AssetSpecification> {
    return await this.assetService.assetSpecification(
      query.asset_id,
      query.specification_id,
    );
  }

  @ApiResponse({
    status: 201,
    description: 'ID of created asset specification',
    type: Number,
  })
  @ApiBody({
    description: 'Asset specification',
    type: CreateAssetSpecificationDto,
  })
  @Post('asset_specification')
  async createAssetSpecification(
    @Query() query: CreateAssetSpecificationQuery,
    @Body() assetSpecificationDto: CreateAssetSpecificationDto,
  ): Promise<number> {
    try {
      const newAssetSpecification =
        await this.assetService.createAssetSpecification(
          query.asset_id,
          assetSpecificationDto,
        );
      return newAssetSpecification.id;
    } catch (e) {
      throw new HttpException(e.message, e.status);
    }
  }

  @ApiResponse({
    status: 201,
    description: 'Created asset id',
    type: String,
  })
  @ApiBody({
    description: 'Asset for customer site',
    type: CreateAssetForCustomerSiteDto,
  })
  @Post('asset')
  async createAssetForCustomerSite(
    @Query() query: CreateAssetForCustomerSiteQuery,
    @Body() assetForCustomerSiteDto: CreateAssetForCustomerSiteDto,
  ): Promise<string> {
    try {
      const assetRegistry = await this.assetService.createAssetForCustomerSite(
        query,
        assetForCustomerSiteDto,
      );
      return assetRegistry.id;
    } catch (e) {
      throw new HttpException(e.message, e.status);
    }
  }
}
