import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetRegistry } from './asset-registry.entity';
import { AssetSpecification } from './asset-specification.entity';
import {
  CreateAssetForCustomerSiteDto,
  CreateAssetForCustomerSiteQuery,
  CreateAssetSpecificationDto,
} from './asset.dto';
import { Customer } from '../customer/customer.entity';
import { CustomerSite } from '../customer-site/customer-site.entity';

@Injectable()
export class AssetService {
  constructor(
    @InjectRepository(AssetRegistry)
    private readonly assetRegistryRepository: Repository<AssetRegistry>,
    @InjectRepository(AssetSpecification)
    private readonly assetSpecificationRepository: Repository<AssetSpecification>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(CustomerSite)
    private readonly customerSiteRepository: Repository<CustomerSite>,
  ) {}

  async siteAsset(siteId: string): Promise<AssetRegistry[]> {
    return await this.assetRegistryRepository.findBy({ at_site: siteId });
  }

  async asset(assetId: string): Promise<AssetRegistry> {
    return await this.assetRegistryRepository.findOneBy({ id: assetId });
  }

  async assetSpecifications(assetId: string): Promise<AssetSpecification[]> {
    return await this.assetSpecificationRepository.findBy({
      asset_id: assetId,
    });
  }

  async assetSpecification(
    assetId: string,
    specificationId: number,
  ): Promise<AssetSpecification> {
    return await this.assetSpecificationRepository.findOneBy({
      asset_id: assetId,
      id: specificationId,
    });
  }

  async createAssetSpecification(
    assetId: string,
    assetSpecificationDto: CreateAssetSpecificationDto,
  ): Promise<AssetSpecification> {
    if (!(await this.assetRegistryRepository.findOneBy({ id: assetId }))) {
      throw new NotFoundException('Asset not found');
    }

    return await this.assetSpecificationRepository.save({
      ...assetSpecificationDto,
      asset_id: assetId,
    });
  }

  async createAssetForCustomerSite(
    query: CreateAssetForCustomerSiteQuery,
    assetForCustomerSiteDto: CreateAssetForCustomerSiteDto,
  ): Promise<AssetRegistry> {
    // Check if customer exists.
    const customer = await this.customerRepository.findOneBy({
      id: query.customer_id,
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    // Check if customer site exists.
    const customerSite = await this.customerRepository.findOneBy({
      id: query.customer_id,
    });

    if (!customerSite) {
      throw new NotFoundException('Customer site not found');
    }

    return await this.assetRegistryRepository.save({
      ...assetForCustomerSiteDto,
      owner: query.customer_id,
      at_site: query.customer_site_id,
    });
  }
}
