import { AggFunc, Interval } from './market.enum';

export interface IPriceDataQuery {
  market_name?: string;
  market_area?: string;
  start_date?: string;
  end_date?: string;
}

export interface IAggregateQuery {
  market_name?: string;
  market_area?: string;
  start_date?: string;
  end_date?: string;
  aggfunc?: AggFunc;
  interval: Interval;
}
