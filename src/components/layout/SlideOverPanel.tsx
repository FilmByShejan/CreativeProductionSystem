import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSlideOver } from '@/contexts/SlideOverContext';
import { Button } from '@/components/ui/button';

interface SlideOverPanelProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  width?: 'sm' | 'md' | 'lg' | 'xl';
}

const widthClasses = {
  sm: 'w-96',
  md: 'w-[480px]',
  lg: 'w-[600px]',
  xl: 'w-[800px]',
};

export function SlideOverPanel({ children, title, subtitle, width = 'lg' }: SlideOverPanelProps) {
  const { state, closeSlideOver } = useSlideOver();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSlideOver();
      }
    };

    if (state.isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [state.isOpen, closeSlideOver]);

  if (!state.isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={closeSlideOver}
      />

      {/* Panel */}
      <div
        className={cn(
          'fixed right-0 top-0 h-full bg-card border-l border-border z-50 flex flex-col animate-slide-in-right',
          widthClasses[width]
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
            {subtitle && (
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={closeSlideOver}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
          {children}
        </div>
      </div>
    </>
  );
}
