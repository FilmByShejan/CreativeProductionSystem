import { Outlet } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';
import { CommandPalette } from '@/components/CommandPalette';
import { SlideOverProvider } from '@/contexts/SlideOverContext';
import { SlideOverContainer } from '@/components/slideOver/SlideOverContainer';

export function MainLayout() {
  return (
    <SlideOverProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
        <CommandPalette />
        <SlideOverContainer />
      </div>
    </SlideOverProvider>
  );
}
