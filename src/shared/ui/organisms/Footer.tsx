import { siteConfig } from '@/core/config/site.config';
import { Container } from '@/shared/ui/atoms/Container';

export function Footer() {
    return (
        <footer className="border-t border-border bg-surface-muted py-8">
            <Container className="flex flex-col items-center justify-between gap-4 text-sm text-ink-muted sm:flex-row">
                <p>
                    © {new Date().getFullYear()} | {siteConfig.name}. Todos os direitos reservados.
                </p>
                <div className="flex items-center gap-5">
                    <a
                        href={siteConfig.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-ink"
                    >
                        GitHub
                    </a>
                    <a
                        href={siteConfig.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-ink"
                    >
                        LinkedIn
                    </a>
                </div>
            </Container>
        </footer>
    );
}
