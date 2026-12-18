import { Outlet } from 'react-router-dom';
import { siteConfig } from '@/core/config/site.config';
import { WhatsAppFloatButton } from '@/shared/ui/molecules/WhatsAppFloatButton';
import { Footer } from '@/shared/ui/organisms/Footer';
import { Navbar } from '@/shared/ui/organisms/Navbar';

export function PublicLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-surface text-ink">
            <Navbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />

            <WhatsAppFloatButton defaultMessage={siteConfig.defaultWhatsappMessage} />
        </div>
    );
}
