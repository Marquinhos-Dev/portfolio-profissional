import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/shared/ui/atoms/Button';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';

export function NotFoundPage() {
    useDocumentTitle('Página não encontrada (404)', { noIndex: true });

    return (
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-card border border-brand-200 dark:border-brand-900 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
                <Compass className="h-8 w-8" />
            </div>
            <span className="text-sm font-semibold tracking-wider text-brand-600 dark:text-brand-400 uppercase">
                Erro 404
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Página não encontrada
            </h1>
            <p className="mt-3 max-w-md text-ink-muted">
                O endereço que você acessou pode ter sido removido, renomeado ou está temporariamente indisponível.
            </p>
            <div className="mt-8">
                <Link to="/">
                    <Button size="lg">
                        <ArrowLeft className="h-4 w-4" />
                        Voltar para o início
                    </Button>
                </Link>
            </div>
        </section>
    );
}