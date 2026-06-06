import { Module } from '@nestjs/common';
import { MarketController } from './market.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarketPriceData } from './market.entity';
import { MarketService } from './market.service';

@Module({
  imports: [TypeOrmModule.forFeature([MarketPriceData])],
  controllers: [MarketController],
  providers: [MarketService],
})
export class MarketModule {
  /*
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('/markets/price_data');
    consumer.apply(AuthMiddleware).forRoutes('/markets/aggregates');
  }

 */
}
