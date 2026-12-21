import React from 'react';

interface SceneTransitionProps {
  transitioning: boolean;
  label?: string;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({ transitioning, label }) => {
  return (
    <div
      aria-hidden={!transitioning}
      className={`pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#06040d] transition-opacity duration-500 ${
        transitioning ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {label && transitioning && (
        <p className="font-display text-xl sm:text-2xl tracking-[0.22em] uppercase text-amber-200/90 px-6 text-center">
          {label}
        </p>
      )}
    </div>
  );
};
