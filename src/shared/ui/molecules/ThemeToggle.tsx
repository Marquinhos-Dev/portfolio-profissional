import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/hooks/useTheme';
import { cn } from '@/shared/utils/cn';

interface ThemeToggleProps {
    className?: string | undefined;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
    const { isDark, toggleTheme } = useTheme();
    const label = isDark ? 'Ativar tema claro' : 'Ativar tema escuro';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={label}
            title={label}
            aria-pressed={isDark}
            className={cn(
                'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors cursor-pointer hover:bg-surface-muted hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
                className,
            )}
        >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
    );
}
