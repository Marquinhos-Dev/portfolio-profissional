import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/core/config/site.config';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Badge } from '@/shared/ui/atoms/Badge';
import { buttonVariants } from '@/shared/ui/atoms/buttonVariants';
import { Card } from '@/shared/ui/atoms/Card';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { Section } from '@/shared/ui/organisms/Section';

interface ThankYouLocationState {
    whatsappUrl?: string;
    name?: string;
    projectType?: string;
}

function readLocationState(state: unknown): ThankYouLocationState {
    if (typeof state !== 'object' || state === null) {
        return {};
    }

    const record = state as Record<string, unknown>;
    const result: ThankYouLocationState = {};

    if (typeof record.whatsappUrl === 'string' && record.whatsappUrl.startsWith('https://wa.me/')) {
        result.whatsappUrl = record.whatsappUrl;
    }
    if (typeof record.name === 'string' && record.name.trim().length > 0) {
        result.name = record.name.trim();
    }
    if (typeof record.projectType === 'string' && record.projectType.trim().length > 0) {
        result.projectType = record.projectType.trim();
    }

    return result;
}

export function ThankYouPage() {
    useDocumentTitle('Solicitação recebida', {
        description: 'Resumo do seu orçamento preparado para atendimento no WhatsApp.',
        noIndex: true,
    });

    const location = useLocation();
    const { whatsappUrl, name, projectType } = readLocationState(location.state);

    const fallbackWhatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.defaultWhatsappMessage,
    )}`;
    const targetWhatsappUrl = whatsappUrl ?? fallbackWhatsappUrl;

    return (
        <Section bordered={false} className="py-16 md:py-24">
            <Card padding="lg" className="max-w-2xl mx-auto text-center">
                <IconBox
                    variant="soft"
                    shape="circle"
                    size="lg"
                    className="mx-auto mb-5"
                >
                    <CheckCircle2 className="w-7 h-7" />
                </IconBox>

                <Badge className="uppercase tracking-wider mb-4">
                    Solicitação preparada
                </Badge>

                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink">
                    {name ? `Obrigado, ${name}!` : 'Obrigado!'} Seu resumo está pronto.
                </h1>

                <p className="mt-4 text-base text-ink-muted leading-relaxed max-w-xl mx-auto">
                    Abri uma nova aba com a sua mensagem pronta para enviarmos no WhatsApp. Se o
                    navegador bloqueou a abertura automática, use o botão abaixo.
                </p>

                {projectType && (
                    <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm">
                        <span className="text-ink-muted">Solução selecionada:</span>
                        <span className="font-semibold text-ink">{projectType}</span>
                    </div>
                )}

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                        href={targetWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({ variant: 'primary', size: 'lg' })}
                    >
                        <MessageCircle className="w-4 h-4" />
                        Abrir conversa no WhatsApp
                    </a>

                    <Link
                        to="/"
                        className={buttonVariants({ variant: 'outline', size: 'lg' })}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Voltar para o portfólio
                    </Link>
                </div>
            </Card>
        </Section>
    );
}
