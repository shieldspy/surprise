import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen w-full bg-[#07050f] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-purple-200/15 bg-[#120d22]/90 p-8 text-center shadow-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-amber-200/80 mb-3">Quick Reset</p>
            <h1 className="font-display text-3xl text-slate-100 mb-3">Something Went Wrong</h1>
            <p className="text-sm text-slate-300 leading-relaxed mb-7">
              This page ran into a small hiccup. Reloading will bring the birthday surprise right back.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-200 to-amber-200 text-[#0c0818] text-sm font-semibold cursor-pointer hover:opacity-95 transition-opacity"
            >
              Reload Page
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
