import { Component } from "react";
import { AlertTriangle } from "lucide-react";

/** Keeps a rendering error contained to the page instead of a blank screen. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Portfolio error boundary:", error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center px-6">
          <div className="max-w-md border border-line bg-surface p-8 text-center">
            <AlertTriangle className="mx-auto h-6 w-6 text-accent" aria-hidden="true" />
            <h1 className="mt-4 font-display text-xl font-semibold text-ink">
              Something went wrong
            </h1>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
              This section failed to render. Reload the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-[4px] bg-ink px-5 py-2.5 text-[0.875rem] font-medium text-bg transition-colors hover:bg-accent hover:text-white"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
