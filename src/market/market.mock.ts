import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarketPriceData } from './market.entity';
import { MarketController } from './market.controller';
import { MarketService } from './market.service';

export const marketModule = () => {
  return Test.createTestingModule({
    imports: [TypeOrmModule.forFeature([MarketPriceData])],
    controllers: [MarketController],
    providers: [MarketService],
  });
};
