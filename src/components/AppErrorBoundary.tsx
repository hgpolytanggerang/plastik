import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('HG POLY runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#071120] text-white px-6 py-12">
          <div className="max-w-md w-full rounded-2xl border border-white/15 bg-[#0E1C33] p-6 text-center space-y-4">
            <h1 className="text-xl font-bold">HG POLY</h1>
            <p className="text-sm text-slate-300">
              Terjadi kendala saat memuat halaman. Silakan muat ulang browser Anda.
            </p>
            {this.state.message && (
              <p className="text-xs font-mono text-rose-300 break-words bg-black/25 rounded-lg p-3">
                {this.state.message}
              </p>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
