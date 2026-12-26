import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { siteConfig } from '@/core/config/site.config';
import { buttonVariants } from '@/shared/ui/atoms/buttonVariants';
import { Container } from '@/shared/ui/atoms/Container';
import { IconBox } from '@/shared/ui/atoms/IconBox';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';

export function Navbar() {
    return (
        <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md">
            <Container className="flex h-16 items-center justify-between">
                <Link
                    to="/"
                    className="flex items-center gap-2.5 font-bold tracking-tight text-ink transition-opacity hover:opacity-85"
                >
                    <IconBox variant="gradient" shape="square" className="h-9 w-9">
                        <Layers className="h-5 w-5" />
                    </IconBox>
                    <span>{siteConfig.name}</span>
                </Link>

                <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
                    {siteConfig.navItems.map((item) => (
                        <a
                            key={item.href}
                            href={`/${item.href}`}
                            className="rounded-md text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <a href="/#orcamento" className={buttonVariants({ size: 'sm' })}>
                        Começar Agora
                    </a>
                </div>
            </Container>
        </header>
    );
}
