import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// Lets a screen that mounts its own heavy full-viewport canvas (e.g. the
// AlchemicalVortex on ProcessingScreen) signal the global ambient layers
// (MorphingBlobs, ParticleSystem) to pause their rAF loop while it's
// active, instead of three full-screen canvas loops competing for GPU at
// once. The ambient layers stay mounted - this only pauses their loop,
// the same way the tab-hidden pause does - and resume automatically when
// the heavy screen unmounts or deactivates.

interface AmbientLayerContextType {
  suppressAmbientLayers: boolean;
  setSuppressAmbientLayers: (suppress: boolean) => void;
}

const AmbientLayerContext = createContext<AmbientLayerContextType | null>(null);

interface AmbientLayerProviderProps {
  children: ReactNode;
}

export const AmbientLayerProvider: React.FC<AmbientLayerProviderProps> = ({ children }) => {
  const [suppressAmbientLayers, setSuppressAmbientLayers] = useState(false);
  return (
    <AmbientLayerContext.Provider value={{ suppressAmbientLayers, setSuppressAmbientLayers }}>
      {children}
    </AmbientLayerContext.Provider>
  );
};

// For ambient layers (MorphingBlobs, ParticleSystem) to read whether they
// should be paused right now. Safe to call outside the provider (defaults
// to not-suppressed) so these components don't hard-require it.
export const useAmbientSuppressed = (): boolean => {
  const ctx = useContext(AmbientLayerContext);
  return ctx?.suppressAmbientLayers ?? false;
};

// For a screen to declare "I'm rendering a heavy full-viewport visual"
// for as long as `active` is true. Automatically un-suppresses on
// unmount or when `active` flips back to false.
export const useSuppressAmbientLayers = (active: boolean): void => {
  const ctx = useContext(AmbientLayerContext);
  useEffect(() => {
    if (!ctx || !active) return undefined;
    ctx.setSuppressAmbientLayers(true);
    return () => ctx.setSuppressAmbientLayers(false);
  }, [active, ctx]);
};
