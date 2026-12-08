import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-midnight text-ivory flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-midnight-elevated border border-gold/40 p-8 text-center space-y-4 shadow-editorial">
            <p className="font-mono text-xs uppercase tracking-editorial text-gold">
              THE IMPACT JOURNAL
            </p>
            <h1 className="font-serif text-3xl font-semibold text-ivory">
              Unable to display this view
            </h1>
            <p className="text-sm text-ivory/75 leading-relaxed">
              An unexpected rendering issue occurred. Reloading the page should restore the full portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gold text-midnight font-semibold text-xs uppercase tracking-widest hover:bg-gold-light transition-colors"
            >
              Reload Portfolio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
