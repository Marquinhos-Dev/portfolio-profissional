import { Outlet } from 'react-router-dom';
import { siteConfig } from '@/core/config/site.config';
import { WhatsAppFloatButton } from '@/shared/ui/molecules/WhatsAppFloatButton';
import { Footer } from '@/shared/ui/organisms/Footer';
import { Navbar } from '@/shared/ui/organisms/Navbar';

export function PublicLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-surface text-ink">
            <a
                href="#conteudo-principal"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-brand focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-brand-600"
            >
                Pular para o conteúdo
            </a>

            <Navbar />

            <main id="conteudo-principal" tabIndex={-1} className="flex-1 focus:outline-none">
                <Outlet />
            </main>

            <Footer />

            <WhatsAppFloatButton defaultMessage={siteConfig.defaultWhatsappMessage} />
        </div>
    );
}
