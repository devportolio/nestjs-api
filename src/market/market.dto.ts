import { ApiProperty } from '@nestjs/swagger';

export class PriceDataResponse {
  @ApiProperty({ description: 'Time period' })
  time_period: Date;

  @ApiProperty({ description: 'Market name' })
  market_name: string;

  @ApiProperty({ description: 'Market area' })
  market_area: string;

  @ApiProperty({ description: 'Value eur', required: false })
  value_eur?: number;
}

export class AggregateMarketResponse {
  @ApiProperty({ description: 'Ts' })
  ts: string;

  @ApiProperty({ description: 'Market name' })
  market_name: string;

  @ApiProperty({ description: 'Market area' })
  market_area: string;

  @ApiProperty({ description: 'Value eur', required: false })
  value: number;
}
