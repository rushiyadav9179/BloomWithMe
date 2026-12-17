import { Component } from 'react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  silent?: boolean;
}

export class LoadErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.silent) return null;

    return (
      <div role="alert" className="fixed bottom-6 right-6 z-[100] max-w-[300px] rounded-2xl border border-rose/30 bg-[#FFF9EF] p-5 shadow-xl">
        <p className="text-sm text-chocolate">
          Unable to load this feature. Please reload and try again.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="bloom-button bloom-button-pink mt-3"
        >
          Reload page
        </button>
      </div>
    );
  }
}
