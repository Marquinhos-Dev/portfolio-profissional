import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/core/config/site.config';

interface WhatsAppFloatButtonProps {
    defaultMessage?: string;
}

export function WhatsAppFloatButton({
    defaultMessage = `Olá! Vim pelo site ${siteConfig.name} e gostaria de mais informações.`,
}: WhatsAppFloatButtonProps) {
    if (!siteConfig.whatsappNumber) return null;

    const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar pelo WhatsApp"
            className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-on-brand shadow-lg transition-all hover:scale-105 hover:bg-brand-700 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
            <MessageCircle className="h-7 w-7" />
        </a>
    );
}