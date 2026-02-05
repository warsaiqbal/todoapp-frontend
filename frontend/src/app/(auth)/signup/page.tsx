// frontend/src/app/(auth)/signup/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthGuard from '@/components/auth-guard';
import { useAuth } from '@/hooks/use-auth';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // In a real app, this would call an authentication API
    // For now, we'll simulate a successful registration
    try {
      // This is a simulation - in a real app, you would call the backend API
      // const response = await apiClient.auth.register({ name, email, password });

      // Mock user data for simulation
      const mockUserData = {
        userId: 'mock-user-id-' + Date.now(),
        token: 'mock-jwt-token-' + Date.now(),
        email: email,
        name: name,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // Expires in 24 hours
      };

      register(mockUserData);
      router.push('/tasks');
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error('Registration error:', err);
    }
  };

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="flex flex-col lg:flex-row min-h-screen">
          {/* Left side - Branding/Information */}
          <div className="lg:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 flex flex-col justify-center p-12 text-white">
            <div className="max-w-md mx-auto lg:mx-0">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                AI-Powered Task Management
              </h1>
              <p className="mt-4 text-xl text-indigo-100">
                TODO EVOLUTION
              </p>
              <p className="mt-6 text-lg text-indigo-100">
                Manage Tasks Smarter, Achieve More
              </p>
              
              <div className="mt-10 grid grid-cols-3 gap-8">
                <div>
                  <p className="text-3xl font-bold">10k+</p>
                  <p className="mt-2 text-indigo-200">Active Users</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">50k+</p>
                  <p className="mt-2 text-indigo-200">Tasks Completed</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">99%</p>
                  <p className="mt-2 text-indigo-200">Satisfaction Rate</p>
                </div>
              </div>
              
              <div className="mt-12">
                <p className="text-lg font-medium">Everything You Need</p>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-indigo-200 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Smart Organization</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-indigo-200 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Secure & Private</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-indigo-200 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Track Progress</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Right side - Signup Form */}
          <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
            <div className="w-full max-w-md">
              <div className="text-center lg:text-left">
                <div className="flex justify-center lg:justify-start">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-2 rounded-full">
                    <div className="bg-white p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                  Create a new account
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Or{' '}
                  <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                    sign in to your account
                  </Link>
                </p>
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 p-4 mb-6 border border-red-200 mt-6">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <h3 className="text-sm font-medium text-red-800">{error}</h3>
                  </div>
                </div>
              )}

              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="mt-1">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email address
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                    Confirm Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="confirm-password"
                      name="confirm-password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Sign up
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}