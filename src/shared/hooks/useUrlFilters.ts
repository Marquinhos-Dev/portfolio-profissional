import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { z } from 'zod';

export function useUrlFilters<T extends z.ZodTypeAny>(schema: T) {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters = useMemo<z.infer<T>>(() => {
        const raw: Record<string, string> = {};
        searchParams.forEach((value, key) => {
            raw[key] = value;
        });
        return schema.parse(raw);
    }, [searchParams, schema]);

    const setFilters = useCallback(
        (updates: Partial<z.infer<T>>) => {
            setSearchParams(
                (prev) => {
                    const next = new URLSearchParams(prev);

                    Object.entries(updates).forEach(([key, value]) => {
                        if (value === undefined || value === null || value === '') {
                            next.delete(key);
                        } else {
                            next.set(key, String(value));
                        }
                    });

                    return next;
                },
                { replace: true },
            );
        },
        [setSearchParams],
    );

    const resetFilters = useCallback(() => {
        setSearchParams({}, { replace: true });
    }, [setSearchParams]);

    return { filters, setFilters, resetFilters };
}