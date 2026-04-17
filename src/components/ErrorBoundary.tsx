import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center flex-col gap-4 text-center px-6">
          <p className="text-primary text-xs uppercase tracking-widest font-body">
            Mirasco Events
          </p>
          <h1 className="font-display text-4xl text-foreground font-bold">
            Something went wrong
          </h1>
          <p className="text-muted-foreground font-body text-sm max-w-md">
            We're polishing our canvas. Please refresh the page to try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-primary text-black px-8 py-3 rounded-full font-body text-xs uppercase tracking-widest font-bold hover:bg-white transition-all"
          >
            Refresh Page
          </button>
          {process.env.NODE_ENV === "development" && this.state.error && (
            <pre className="mt-4 text-left text-xs text-red-400 bg-black/50 p-4 rounded-xl max-w-2xl overflow-auto">
              {this.state.error.message}
              {"\n"}
              {this.state.error.stack}
            </pre>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
