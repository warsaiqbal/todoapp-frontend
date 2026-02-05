// frontend/src/components/empty-state.tsx
import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  message: string;
  actionText?: string;
  actionUrl?: string;
}

const EmptyState = ({ title, message, actionText, actionUrl }: EmptyStateProps) => {
  return (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 mb-4">
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 13h6m-6-3h6m-6-3h6m-6 12H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5M9 13V9m0 0l12-4m-12 4l6 2v5"
          />
        </svg>
      </div>
      <h3 className="mt-2 text-lg font-medium text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-600 max-w-xs mx-auto">{message}</p>
      {actionText && actionUrl && (
        <div className="mt-6">
          <Link
            href={actionUrl}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {actionText}
          </Link>
        </div>
      )}
    </div>
  );
};

export default EmptyState;