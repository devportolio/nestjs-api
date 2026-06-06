import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AggregateMarketResponse, PriceDataResponse } from './market.dto';
import { AggFunc, Interval, MarketArea, MarketName } from './market.enum';
import { MarketService } from './market.service';
import { IAggregateQuery, IPriceDataQuery } from './market.interface';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard(['jwt', 'api-key']))
@ApiBearerAuth()
@ApiTags('Market Data')
@Controller('markets')
export class MarketController {
  constructor(private readonly marketService: MarketService) {}

  @ApiResponse({
    description: 'Price Data',
    type: [PriceDataResponse],
  })
  @ApiQuery({
    name: 'market_name',
    enum: MarketName,
    required: false,
    isArray: true,
  })
  @ApiQuery({ name: 'market_area', enum: MarketArea, required: false })
  @ApiQuery({ name: 'end_date', type: 'timestamp', required: false })
  @ApiQuery({ name: 'start_date', type: 'timestamp', required: false })
  @Get('price_data')
  async priceData(
    @Query() query: IPriceDataQuery,
  ): Promise<PriceDataResponse[]> {
    return await this.marketService.getPriceData(query);
  }

  @ApiResponse({
    description: 'Aggregates market',
    type: [AggregateMarketResponse],
  })
  @ApiQuery({
    name: 'market_name',
    enum: MarketName,
    required: false,
    isArray: true,
  })
  @ApiQuery({ name: 'market_area', enum: MarketArea, required: false })
  @ApiQuery({ name: 'end_date', type: Date, required: false })
  @ApiQuery({ name: 'start_date', type: Date, required: false })
  @ApiQuery({ name: 'interval', enum: Interval, required: false })
  @ApiQuery({ name: 'aggfunc', enum: AggFunc, required: false })
  @Get('aggregates')
  async aggregates(
    @Query() query: IAggregateQuery,
  ): Promise<AggregateMarketResponse[]> {
    return await this.marketService.getAggregates(query);
  }
}
