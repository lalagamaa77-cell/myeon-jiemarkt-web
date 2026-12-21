import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || "Terjadi kesalahan tidak terduga.",
    };
  }

  componentDidCatch(error: Error): void {
    console.error("App ErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-lavender-50">
          <div className="max-w-md w-full rounded-3xl bg-white border-2 border-dashed border-lavender-300 p-6 text-center space-y-3 shadow-lg">
            <span className="text-4xl inline-block">🥐</span>
            <h1 className="font-display font-bold text-xl text-lavender-900">
              Ups, ada kendala sebentar
            </h1>
            <p className="text-xs font-semibold text-lavender-700 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-berry-500 text-white font-display font-semibold text-sm cursor-pointer"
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
