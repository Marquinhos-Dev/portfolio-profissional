import { useEffect } from 'react';
import { siteConfig } from '@/core/config/site.config';

interface DocumentSeoOptions {
    description?: string;
}

export function useDocumentTitle(title?: string, options?: DocumentSeoOptions): void {
    useEffect(() => {
        const previousTitle = document.title;

        document.title = title ? `${title} | ${siteConfig.name}` : siteConfig.name;

        if (options?.description) {
            let metaDescription = document.querySelector('meta[name="description"]');

            if (!metaDescription) {
                metaDescription = document.createElement('meta');
                metaDescription.setAttribute('name', 'description');
                document.head.appendChild(metaDescription);
            }

            metaDescription.setAttribute('content', options.description);
        }

        return () => {
            document.title = previousTitle;
        };
    }, [title, options?.description]);
}