import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { SlideOverState } from '@/types/models';

interface SlideOverContextType {
  state: SlideOverState;
  openSlideOver: (type: SlideOverState['type'], entityId: string) => void;
  closeSlideOver: () => void;
}

const SlideOverContext = createContext<SlideOverContextType | undefined>(undefined);

export function SlideOverProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SlideOverState>({
    isOpen: false,
    type: null,
    entityId: null,
  });

  const openSlideOver = useCallback((type: SlideOverState['type'], entityId: string) => {
    setState({ isOpen: true, type, entityId });
  }, []);

  const closeSlideOver = useCallback(() => {
    setState({ isOpen: false, type: null, entityId: null });
  }, []);

  return (
    <SlideOverContext.Provider value={{ state, openSlideOver, closeSlideOver }}>
      {children}
    </SlideOverContext.Provider>
  );
}

export function useSlideOver() {
  const context = useContext(SlideOverContext);
  if (!context) {
    throw new Error('useSlideOver must be used within a SlideOverProvider');
  }
  return context;
}
