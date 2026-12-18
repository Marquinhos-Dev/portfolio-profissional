import type { PortfolioContent } from './portfolio.types';

export interface IPortfolioRepository {
    getContent(): PortfolioContent;
}