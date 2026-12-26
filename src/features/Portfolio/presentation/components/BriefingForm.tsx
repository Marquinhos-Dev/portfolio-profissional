import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ExternalLink, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { container } from '@/app/di/container';
import { siteConfig } from '@/core/config/site.config';
import { Button } from '@/shared/ui/atoms/Button';
import { Card } from '@/shared/ui/atoms/Card';
import { Input } from '@/shared/ui/atoms/Input';
import { Textarea } from '@/shared/ui/atoms/Textarea';
import { Alert } from '@/shared/ui/molecules/Alert';
import { FormField } from '@/shared/ui/molecules/FormField';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

const briefingSchema = z.object({
    name: z.string().min(2, 'Informe seu nome.'),
    contact: z.string().min(8, 'Informe seu WhatsApp ou e-mail para retorno.'),
    projectType: z.string().min(1, 'Selecione o tipo de projeto.'),
    features: z.array(z.string()),
    notes: z.string().optional(),
});

export function BriefingForm() {
    const navigate = useNavigate();
    const { contact: contactContent } = container.portfolioRepository.getContent();
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [projectType, setProjectType] = useState<string>(
        contactContent.projectTypes[0] ?? '',
    );
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    const [notes, setNotes] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const directWhatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.defaultWhatsappMessage,
    )}`;

    function toggleFeature(feature: string) {
        setSelectedFeatures((prev) =>
            prev.includes(feature) ? prev.filter((item) => item !== feature) : [...prev, feature],
        );
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);

        const parsed = briefingSchema.safeParse({
            name,
            contact,
            projectType,
            features: selectedFeatures,
            notes,
        });

        if (!parsed.success) {
            setError(parsed.error.issues[0]?.message ?? 'Verifique os dados preenchidos.');
            return;
        }

        setIsSubmitting(true);

        try {
            const { whatsappUrl } = await container.briefingService.submit(parsed.data);
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
            navigate('/obrigado', {
                state: {
                    whatsappUrl,
                    name: parsed.data.name,
                    projectType: parsed.data.projectType,
                },
            });
        } catch {
            setError(
                'Não foi possível enviar pelo formulário agora. Tente novamente ou use o botão do WhatsApp.',
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Section id="orcamento">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-6">
                    <SectionHeader
                        badge={contactContent.badge}
                        title={contactContent.title}
                        description={contactContent.description}
                        className="mb-0"
                    />

                    <Card padding="md" className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-ink-muted">
                            Canais Diretos
                        </h3>

                        <div className="space-y-3 text-sm">
                            <a
                                href={directWhatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-ink font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                <MessageCircle className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                                <span>Falar diretamente no WhatsApp</span>
                            </a>

                            {siteConfig.email && (
                                <a
                                    href={`mailto:${siteConfig.email}`}
                                    className="flex items-center gap-3 text-ink font-medium hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                >
                                    <Mail className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                                    <span>{siteConfig.email}</span>
                                </a>
                            )}

                            <div className="flex items-start gap-3 text-ink-muted">
                                <MapPin className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
                                <span>{siteConfig.location}</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-border flex flex-wrap items-center gap-4 text-sm font-medium">
                            {siteConfig.links.instagram && (
                                <a
                                    href={siteConfig.links.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-brand-700 dark:text-brand-400 hover:underline"
                                >
                                    Instagram
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
                            <a
                                href={siteConfig.links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-brand-700 dark:text-brand-400 hover:underline"
                            >
                                LinkedIn
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <a
                                href={siteConfig.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-brand-700 dark:text-brand-400 hover:underline"
                            >
                                GitHub
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </Card>
                </div>

                <Card padding="none" className="lg:col-span-7 p-6 sm:p-8">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-ink">
                            Monte uma prévia do seu projeto
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted">
                            Marque o que você imagina para a sua empresa. Seus dados chegam
                            organizados para mim e já abrimos a conversa no WhatsApp.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormField label="Seu nome" htmlFor="briefing-name" required>
                                <Input
                                    id="briefing-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Ex: João Silva"
                                />
                            </FormField>

                            <FormField
                                label="Seu WhatsApp ou E-mail"
                                htmlFor="briefing-contact"
                                required
                            >
                                <Input
                                    id="briefing-contact"
                                    type="text"
                                    value={contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    placeholder="Ex: (41) 99999-9999"
                                />
                            </FormField>
                        </div>

                        <FormField
                            label="1. Qual solução mais combina com o que você precisa?"
                            labelClassName="mb-2"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {contactContent.projectTypes.map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        aria-pressed={projectType === type}
                                        onClick={() => setProjectType(type)}
                                        className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                            projectType === type
                                                ? 'border-brand-600 bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300'
                                                : 'border-border bg-surface text-ink hover:border-brand-500'
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </FormField>

                        <FormField
                            label="2. Quais recursos gostaria de incluir? (Opcional)"
                            labelClassName="mb-2"
                        >
                            <div className="space-y-2">
                                {contactContent.extraFeatures.map((feature) => (
                                    <label
                                        key={feature}
                                        className="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface text-ink hover:border-brand-500/60 focus-within:border-brand-600 transition-colors cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedFeatures.includes(feature)}
                                            onChange={() => toggleFeature(feature)}
                                            className="w-4 h-4 accent-brand-600"
                                        />
                                        <span className="text-sm">{feature}</span>
                                    </label>
                                ))}
                            </div>
                        </FormField>

                        <FormField
                            label="3. Conte em poucas palavras sobre a sua ideia ou negócio (Opcional)"
                            htmlFor="briefing-notes"
                        >
                            <Textarea
                                id="briefing-notes"
                                rows={3}
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Ex: Tenho uma clínica e quero que os pacientes agendem horários e recebam confirmação no WhatsApp..."
                            />
                        </FormField>

                        {error && <Alert variant="error">{error}</Alert>}

                        <Button
                            type="submit"
                            size="lg"
                            disabled={isSubmitting}
                            className="w-full"
                        >
                            <Send className="w-4 h-4" />
                            {isSubmitting
                                ? 'Preparando envio...'
                                : 'Enviar resumo e falar no WhatsApp'}
                        </Button>
                    </form>
                </Card>
            </div>
        </Section>
    );
}
