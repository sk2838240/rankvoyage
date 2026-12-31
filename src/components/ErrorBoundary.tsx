import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

const CMS_STORAGE_KEY = 'rank_voyage_cms_v2';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetData = () => {
    try {
      localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen rv-ambient-bg flex items-center justify-center px-4 py-24">
          <div className="w-full max-w-md rv-card p-10 text-center border border-blue-100">
            <p className="font-extrabold text-5xl text-[#1D63ED]/40 mb-4">!</p>
            <h1 className="text-2xl font-extrabold text-[#0B2240] mb-2">Something went wrong</h1>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              An unexpected error interrupted this page. Reloading usually fixes it.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="rv-pill-btn px-6 py-3 text-sm font-bold bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="rv-pill-btn px-6 py-3 bg-white border border-blue-200 text-[#0B2240] text-sm font-semibold"
              >
                Go Home
              </a>
            </div>
            <button
              type="button"
              onClick={this.handleResetData}
              className="mt-5 text-[11px] font-semibold text-slate-400 underline underline-offset-2 hover:text-[#1D63ED] transition-colors cursor-pointer"
            >
              Still broken? Clear saved CMS data &amp; reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}