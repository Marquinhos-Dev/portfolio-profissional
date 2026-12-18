import { env } from '@/core/config/env';
import { AxiosHttpClient } from '@/infra/http/AxiosHttpClient';
import { LeadApiRepository } from '@/features/Leads/infra/LeadApiRepository';
import { StaticPortfolioRepository } from '@/features/Portfolio/infra/StaticPortfolioRepository';
import { BriefingService } from '@/features/Portfolio/application/BriefingService';

const httpClient = new AxiosHttpClient(env.VITE_API_URL ?? '');

export const container = {
    httpClient,
    leadRepository: new LeadApiRepository(httpClient),
    portfolioRepository: new StaticPortfolioRepository(),
    briefingService: new BriefingService(httpClient),
} as const;
