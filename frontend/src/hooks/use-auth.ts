// frontend/src/hooks/use-auth.ts
import { useState, useEffect } from 'react';

interface UserSession {
  userId: string;
  token: string;
  email: string;
  name?: string;
  expiresAt: Date;
  isLoggedIn: boolean;
}

const useAuth = () => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is logged in on component mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Check if token exists and is valid
        const token = localStorage.getItem('auth-token');
        const userStr = localStorage.getItem('user-data');
        
        if (token && userStr) {
          try {
            const userData = JSON.parse(userStr);
            const session: UserSession = {
              ...userData,
              expiresAt: new Date(userData.expiresAt),
              isLoggedIn: true
            };
            
            // Check if token is still valid
            if (session.expiresAt > new Date()) {
              setUser(session);
            } else {
              // Token expired, clear it
              localStorage.removeItem('auth-token');
              localStorage.removeItem('user-data');
            }
          } catch (e) {
            console.error('Error parsing user data:', e);
          }
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = (userData: Omit<UserSession, 'isLoggedIn'>) => {
    const session: UserSession = {
      ...userData,
      isLoggedIn: true
    };
    
    localStorage.setItem('auth-token', userData.token);
    localStorage.setItem('user-data', JSON.stringify({
      ...userData,
      expiresAt: userData.expiresAt.toISOString()
    }));
    
    setUser(session);
  };

  const logout = () => {
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user-data');
    setUser(null);
  };

  const register = (userData: Omit<UserSession, 'isLoggedIn'>) => {
    // Registration is similar to login in this context
    login(userData);
  };

  return {
    user,
    isLoggedIn: !!user?.isLoggedIn,
    isLoading,
    login,
    logout,
    register
  };
};

export { useAuth };