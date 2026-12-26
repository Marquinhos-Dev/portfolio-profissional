import { z } from 'zod';

const emptyToUndefined = (value: unknown) =>
    typeof value === 'string' && value.trim() === '' ? undefined : value;

const envSchema = z.object({
    VITE_APP_NAME: z.preprocess(
        emptyToUndefined,
        z.string().min(1, 'VITE_APP_NAME é obrigatório no .env'),
    ),
    VITE_WHATSAPP_NUMBER: z.preprocess(
        emptyToUndefined,
        z.string().min(10, 'VITE_WHATSAPP_NUMBER é obrigatório no .env'),
    ),
    VITE_GITHUB_URL: z.preprocess(
        emptyToUndefined,
        z.url('VITE_GITHUB_URL deve ser uma URL válida no .env'),
    ),
    VITE_LINKEDIN_URL: z.preprocess(
        emptyToUndefined,
        z.url('VITE_LINKEDIN_URL deve ser uma URL válida no .env'),
    ),
    VITE_API_URL: z.preprocess(emptyToUndefined, z.url().optional()),
    VITE_FORM_ENDPOINT: z.preprocess(emptyToUndefined, z.url().optional()), // Opcional: URL do Web3Forms, Formspree ou sua API Node
    VITE_EMAIL: z.preprocess(
        emptyToUndefined,
        z.email('VITE_EMAIL deve ser um e-mail válido no .env').optional(),
    ),
    VITE_INSTAGRAM_URL: z.preprocess(
        emptyToUndefined,
        z.url('VITE_INSTAGRAM_URL deve ser uma URL válida no .env').optional(),
    ),
    VITE_CNPJ: z.preprocess(
        emptyToUndefined,
        z.string().min(14, 'VITE_CNPJ deve conter um CNPJ válido no .env').optional(),
    ),
});

export const env = envSchema.parse(import.meta.env);