import { useEffect } from 'react';
import { siteConfig } from '@/core/config/site.config';

interface DocumentSeoOptions {
    description?: string | undefined;
    noIndex?: boolean | undefined;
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

        let createdRobotsMeta: HTMLMetaElement | null = null;
        let previousRobotsContent: string | null = null;

        if (options?.noIndex) {
            const existingRobots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
            if (existingRobots) {
                previousRobotsContent = existingRobots.getAttribute('content');
                existingRobots.setAttribute('content', 'noindex, nofollow');
            } else {
                createdRobotsMeta = document.createElement('meta');
                createdRobotsMeta.setAttribute('name', 'robots');
                createdRobotsMeta.setAttribute('content', 'noindex, nofollow');
                document.head.appendChild(createdRobotsMeta);
            }
        }

        return () => {
            document.title = previousTitle;

            if (createdRobotsMeta) {
                createdRobotsMeta.remove();
            } else if (options?.noIndex) {
                const existingRobots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
                if (existingRobots) {
                    if (previousRobotsContent !== null) {
                        existingRobots.setAttribute('content', previousRobotsContent);
                    } else {
                        existingRobots.removeAttribute('content');
                    }
                }
            }
        };
    }, [title, options?.description, options?.noIndex]);
}
