import { siteConfig } from '@/core/config/site.config';
import { Container } from '@/shared/ui/atoms/Container';

export function Footer() {
    const whatsappHref = siteConfig.whatsappNumber
        ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              siteConfig.defaultWhatsappMessage,
          )}`
        : null;

    return (
        <footer className="border-t border-border bg-surface-muted py-8">
            <Container className="flex flex-col items-center justify-between gap-4 text-sm text-ink-muted md:flex-row">
                <div className="text-center md:text-left">
                    <p>
                        © {new Date().getFullYear()} | {siteConfig.name}. Todos os direitos
                        reservados.
                    </p>
                    <p className="mt-1 text-xs">{siteConfig.location}</p>
                    {siteConfig.cnpj && (
                        <p className="mt-0.5 text-xs">CNPJ: {siteConfig.cnpj}</p>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-5">
                    {whatsappHref && (
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-ink"
                        >
                            WhatsApp
                        </a>
                    )}
                    {siteConfig.email && (
                        <a
                            href={`mailto:${siteConfig.email}`}
                            className="transition-colors hover:text-ink"
                        >
                            E-mail
                        </a>
                    )}
                    {siteConfig.links.instagram && (
                        <a
                            href={siteConfig.links.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-ink"
                        >
                            Instagram
                        </a>
                    )}
                    <a
                        href={siteConfig.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-ink"
                    >
                        LinkedIn
                    </a>
                    <a
                        href={siteConfig.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-ink"
                    >
                        GitHub
                    </a>
                </div>
            </Container>
        </footer>
    );
}
