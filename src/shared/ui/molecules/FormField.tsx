import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

interface FormFieldProps {
    label: string;
    htmlFor?: string | undefined;
    required?: boolean | undefined;
    children: ReactNode;
    className?: string | undefined;
    labelClassName?: string | undefined;
}

export function FormField({
    label,
    htmlFor,
    required,
    children,
    className,
    labelClassName,
}: FormFieldProps) {
    return (
        <div className={className}>
            <label
                htmlFor={htmlFor}
                className={cn('block text-sm font-semibold text-ink mb-1.5', labelClassName)}
            >
                {label}
                {required && ' *'}
            </label>
            {children}
        </div>
    );
}
