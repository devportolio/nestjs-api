import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetController } from './asset.controller';
import { AssetService } from './asset.service';
import { AssetRegistry } from './asset-registry.entity';
import { AssetSpecification } from './asset-specification.entity';
import { Customer } from '../customer/customer.entity';
import { CustomerSite } from '../customer-site/customer-site.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AssetRegistry,
      AssetSpecification,
      Customer,
      CustomerSite,
    ]),
  ],
  controllers: [AssetController],
  providers: [AssetService],
})
export class AssetModule {}
