import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { Send } from 'lucide-react';
import { container } from '@/app/di/container';
import { Button } from '@/shared/ui/atoms/Button';
import { Card } from '@/shared/ui/atoms/Card';
import { Input } from '@/shared/ui/atoms/Input';
import { Textarea } from '@/shared/ui/atoms/Textarea';
import { Alert } from '@/shared/ui/molecules/Alert';
import { FormField } from '@/shared/ui/molecules/FormField';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { Section } from '@/shared/ui/organisms/Section';

const PROJECT_TYPES = [
    'Landing Page (Site de Vendas)',
    'Dashboard (Painel de Controle)',
    'SaaS / Sistema Web Completo',
    'Aplicativo Android (APK)',
    'Ainda não sei, preciso de orientação',
];

const EXTRA_FEATURES = [
    'Pagamentos online (Pix, Cartão, Assinatura)',
    'Envio automático de WhatsApp, E-mail ou SMS',
    'Login e permissões por tipo de usuário',
    'Upload e armazenamento de arquivos na nuvem',
    'Criação de identidade visual / logo / cores',
];

const briefingSchema = z.object({
    name: z.string().min(2, 'Informe seu nome.'),
    contact: z.string().min(8, 'Informe seu WhatsApp ou e-mail para retorno.'),
    projectType: z.string().min(1, 'Selecione o tipo de projeto.'),
    features: z.array(z.string()),
    notes: z.string().optional(),
});

export function BriefingForm() {
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0] ?? '');
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    const [notes, setNotes] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    function toggleFeature(feature: string) {
        setSelectedFeatures((prev) =>
            prev.includes(feature) ? prev.filter((item) => item !== feature) : [...prev, feature]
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
            setSubmitted(true);
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        } catch {
            setError('Não foi possível enviar pelo formulário agora. Tente novamente ou use o botão do WhatsApp.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Section id="orcamento">
            <Card padding="none" className="max-w-3xl mx-auto p-6 sm:p-10">
                    <SectionHeader
                        title="Monte uma prévia do seu projeto"
                        description="Marque o que você imagina para a sua empresa. Seus dados chegam organizados para mim e já abrimos a conversa no WhatsApp."
                        className="mb-8"
                    />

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

                            <FormField label="Seu WhatsApp ou E-mail" htmlFor="briefing-contact" required>
                                <Input
                                    id="briefing-contact"
                                    type="text"
                                    value={contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    placeholder="Ex: (42) 99999-9999"
                                />
                            </FormField>
                        </div>

                        <FormField
                            label="1. Qual formato mais combina com o que você precisa?"
                            labelClassName="mb-2"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {PROJECT_TYPES.map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setProjectType(type)}
                                        className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${projectType === type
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
                                {EXTRA_FEATURES.map((feature) => (
                                    <label
                                        key={feature}
                                        className="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface text-ink hover:border-brand-500/60 transition-colors cursor-pointer"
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

                        {submitted && (
                            <Alert variant="success">
                                Resumo preparado! Se o WhatsApp não abriu automaticamente, clique novamente no botão abaixo.
                            </Alert>
                        )}

                        <Button
                            type="submit"
                            size="lg"
                            disabled={isSubmitting}
                            className="w-full"
                        >
                            <Send className="w-4 h-4" />
                            {isSubmitting ? 'Preparando envio...' : 'Enviar resumo e falar no WhatsApp'}
                        </Button>
                    </form>
                </Card>
        </Section>
    );
}