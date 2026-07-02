import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorFallbackProps {
  error?: Error | null;
  reset?: () => void;
}

export default function ErrorFallback({ error, reset }: ErrorFallbackProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-5 text-center">
      <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-red-500 mb-4">
        <AlertTriangle size={28} />
      </div>
      <h2 className="text-xl font-semibold text-surface-900">
        Something went wrong
      </h2>
      <p className="mt-2 text-sm text-surface-600 max-w-md">
        {error?.message || 'An unexpected error occurred. Please try again.'}
      </p>
      {reset && (
        <button onClick={reset} className="btn btn-primary mt-6">
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
    </div>
  );
}
