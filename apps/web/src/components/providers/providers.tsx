import { TooltipProvider } from '../ui/tooltip';
import { LocaleProvider } from './locale-provider';
import { ThemeProvider } from './theme-provider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultThemePreference='system'>
      <LocaleProvider>
        <TooltipProvider delay={300}>{children}</TooltipProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
