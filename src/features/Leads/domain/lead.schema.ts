import { z } from 'zod';

export const createLeadSchema = z.object({
    name: z.string().min(2, 'Informe seu nome completo'),
    email: z.string().email('E-mail inválido'),
    phone: z.string().min(10, 'Informe um telefone válido com DDD'),
    subject: z.string().min(3, 'Informe o assunto'),
    message: z.string().min(10, 'Descreva brevemente sua necessidade'),
    // Campo Honeypot oculto para bloquear bots sem depender de CAPTCHA pesado
    website: z.string().max(0).optional(),
});

export type CreateLeadDTO = z.infer<typeof createLeadSchema>;