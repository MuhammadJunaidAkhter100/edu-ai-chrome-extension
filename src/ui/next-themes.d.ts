declare module 'next-themes' {
    import { ComponentType, ReactNode } from 'react';

    export const ThemeProvider: ComponentType<{
        attribute?: string;
        defaultTheme?: string;
        enableSystem?: boolean;
        children: ReactNode;
    }>;

    export function useTheme(): {
        theme: string | undefined;
        setTheme: (theme: string) => void;
    };
}
