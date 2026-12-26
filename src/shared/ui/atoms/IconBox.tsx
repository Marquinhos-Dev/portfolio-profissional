import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

export type IconBoxVariant = 'soft' | 'solid' | 'gradient';
export type IconBoxShape = 'square' | 'rounded' | 'circle';
export type IconBoxSize = 'sm' | 'md' | 'lg';

interface IconBoxProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: IconBoxVariant;
    shape?: IconBoxShape;
    size?: IconBoxSize;
}

const variants: Record<IconBoxVariant, string> = {
    soft: 'bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-900 text-brand-600 dark:text-brand-400',
    solid: 'bg-brand-600 text-on-brand shadow-glow',
    gradient: 'bg-brand-gradient text-on-brand shadow-glow',
};

const shapes: Record<IconBoxShape, string> = {
    square: 'rounded-lg',
    rounded: 'rounded-xl',
    circle: 'rounded-full',
};

const sizes: Record<IconBoxSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
};

export function IconBox({
    variant = 'soft',
    shape = 'square',
    size = 'md',
    className,
    ...props
}: IconBoxProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center justify-center shrink-0',
                variants[variant],
                shapes[shape],
                sizes[size],
                className,
            )}
            {...props}
        />
    );
}
