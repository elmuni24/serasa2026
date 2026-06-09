import React from "react";

type State = { hasError: boolean; error?: Error };

class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Log error for debugging
     
    console.error("ErrorBoundary caught:", error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const { error } = this.state as State;
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-6">
          <div className="rounded-3xl border border-border bg-muted/80 p-8 text-center shadow-2xl shadow-black/20 max-w-xl">
            <h2 className="text-2xl font-semibold mb-4">Terjadi kesalahan</h2>
            <p className="text-sm text-muted-foreground mb-4">Maaf, ada masalah memuat komponen. Coba muat ulang atau hubungi pengembang.</p>
            {error && !import.meta.env.PROD && (
              <details className="text-left mb-4 max-h-40 overflow-auto text-xs text-muted-foreground bg-background/30 p-3 rounded">
                <summary className="cursor-pointer font-medium">Tampilkan detail error</summary>
                <pre className="whitespace-pre-wrap">{error.message}
{error.stack}</pre>
              </details>
            )}
            <div className="flex gap-3 justify-center">
              <button onClick={this.handleRetry} className="px-4 py-2 rounded-md bg-primary text-primary-foreground">Muat Ulang</button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
