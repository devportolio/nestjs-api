import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MarketPriceData } from './market.entity';
import { AggregateMarketResponse, PriceDataResponse } from './market.dto';
import { IAggregateQuery, IPriceDataQuery } from './market.interface';
import { AggFunc, Interval } from './market.enum';

@Injectable()
export class MarketService {
  constructor(
    @InjectRepository(MarketPriceData)
    private readonly marketPriceDataRepository: Repository<MarketPriceData>,
  ) {}

  async getPriceData(query: IPriceDataQuery): Promise<PriceDataResponse[]> {
    const timePeriod = `timezone('UTC', time_period)`;

    return await this.commonQuery(query, '<')
      .select([timePeriod, 'market_name', 'market_area', 'value_eur'])
      .setParameters(query)
      .getMany();
  }

  async getAggregates(
    query: IAggregateQuery,
  ): Promise<AggregateMarketResponse[]> {
    const aggFunction = [AggFunc.sum, AggFunc.avg].includes(query.aggfunc)
      ? query.aggfunc
      : AggFunc.avg;

    const interval =
      typeof query.interval == 'undefined' ? Interval.day : query.interval;
    const dateTrunc = `date_trunc('${interval}', time_period)`;
    const utcDate = `timezone('UTC', ${dateTrunc})`;

    return await this.commonQuery(query, '<=')
      .select([
        'market_name',
        'market_area',
        `${utcDate} AS ts`,
        `${aggFunction}(value_dkk) AS value`,
      ])
      .setParameters(query)
      .addGroupBy('market_name')
      .addGroupBy('market_area')
      .addGroupBy(dateTrunc)
      .getMany();
  }

  commonQuery(
    query: IPriceDataQuery | IAggregateQuery,
    endDateOperator: string,
  ) {
    let marketPriceQuery = this.marketPriceDataRepository.createQueryBuilder();

    if (query.start_date) {
      query.start_date = new Date(query.start_date).toDateString();
      marketPriceQuery = marketPriceQuery.andWhere(
        'time_period >= :start_date',
      );
    }

    if (query.end_date) {
      query.end_date = new Date(query.end_date).toDateString();
      marketPriceQuery = marketPriceQuery.andWhere(
        `time_period ${endDateOperator} :end_date`,
      );
    }

    if (query.market_area) {
      marketPriceQuery = marketPriceQuery.andWhere(
        'market_area in (:market_area)',
      );
    }

    if (query.market_name) {
      marketPriceQuery = marketPriceQuery.andWhere(
        'market_name in (:market_name)',
      );
    }

    return marketPriceQuery;
  }
}
