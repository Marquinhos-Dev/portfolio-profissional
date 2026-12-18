import type { IHttpClient } from '@/core/ports/IHttpClient';
import type { CreateLeadDTO } from '../domain/lead.schema';

export interface ILeadRepository {
    send(data: CreateLeadDTO): Promise<void>;
}

export class LeadApiRepository implements ILeadRepository {
    constructor(private readonly httpClient: IHttpClient) { }

    async send(data: CreateLeadDTO): Promise<void> {
        // Ignora silenciosamente se o honeypot foi preenchido por bot
        if (data.website) return;

        await this.httpClient.post('/leads', {
            name: data.name,
            email: data.email,
            phone: data.phone,
            subject: data.subject,
            message: data.message,
        });
    }
}