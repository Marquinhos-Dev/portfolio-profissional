import { env } from '@/core/config/env';
import { siteConfig } from '@/core/config/site.config';
import type { IHttpClient } from '@/core/ports/IHttpClient';

export interface BriefingPayload {
    name: string;
    contact: string;
    projectType: string;
    features: string[];
    notes?: string | undefined;
}

export interface BriefingSubmitResult {
    whatsappUrl: string;
}

export class BriefingService {
    constructor(private readonly httpClient: IHttpClient) {}

    async submit(data: BriefingPayload): Promise<BriefingSubmitResult> {
        const lines = [
            `Olá ${siteConfig.name}! Gostaria de solicitar um orçamento.`,
            '',
            `*Nome:* ${data.name}`,
            `*Contato:* ${data.contact}`,
            `*Formato desejado:* ${data.projectType}`,
        ];

        if (data.features.length > 0) {
            lines.push(`*Recursos:* ${data.features.join(', ')}`);
        }

        if (data.notes?.trim()) {
            lines.push(`*Detalhes:* ${data.notes.trim()}`);
        }

        const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
            lines.join('\n'),
        )}`;

        if (env.VITE_FORM_ENDPOINT) {
            await this.httpClient.post(env.VITE_FORM_ENDPOINT, data);
        }

        return { whatsappUrl };
    }
}
