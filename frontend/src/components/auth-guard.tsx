// frontend/src/components/auth-guard.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean; // If true, requires authentication; if false, redirects away if authenticated
}

const AuthGuard = ({ children, requireAuth = true }: AuthGuardProps) => {
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      // If authentication is required but user is not logged in
      if (requireAuth && !isLoggedIn) {
        router.push('/login');
      }
      // If authentication is NOT required but user IS logged in
      else if (!requireAuth && isLoggedIn) {
        router.push('/tasks');
      }
    }
  }, [isLoggedIn, isLoading, requireAuth, router]);

  // Show loading state while checking auth status
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // If auth requirements are met, render children
  if ((requireAuth && isLoggedIn) || (!requireAuth && !isLoggedIn)) {
    return <>{children}</>;
  }

  // Otherwise, show nothing while redirecting
  return null;
};

export default AuthGuard;