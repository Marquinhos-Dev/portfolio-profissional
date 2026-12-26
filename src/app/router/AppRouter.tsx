import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/shared/ui/templates/PublicLayout';
import { HomePage } from '@/pages/HomePage';
import { ThankYouPage } from '@/pages/ThankYouPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/obrigado" element={<ThankYouPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}