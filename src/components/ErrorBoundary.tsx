import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { ACADEMY_INFO } from '../data/academyData';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F5FB] dark:bg-[#0C0D24] p-6">
          <div className="max-w-md w-full rounded-[18px] bg-white dark:bg-[#16183A] p-6 shadow-sm border border-[#14163A]/10 dark:border-white/10 text-center space-y-4">
            <h1 className="text-xl font-bold text-[#14163A] dark:text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-[#14163A]/75 dark:text-slate-300">
              Please reload or try again. You can also contact {ACADEMY_INFO.name} directly at{' '}
              <a
                href={`tel:${ACADEMY_INFO.primaryPhone}`}
                className="font-semibold text-[#2B2F8F] dark:text-[#F5B700] underline"
              >
                {ACADEMY_INFO.primaryPhone}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#F5B700] text-[#14163A] font-semibold text-sm hover:brightness-95 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
