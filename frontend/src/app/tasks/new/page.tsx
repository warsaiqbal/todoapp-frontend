// frontend/src/app/tasks/new/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import AuthGuard from '@/components/auth-guard';
import TaskForm from '@/components/task-form';

export default function NewTaskPage() {
  const router = useRouter();
  const [error, setError] = useState('');

  const handleSubmit = async (taskData: {
    title: string;
    description?: string;
    dueDate?: string;
    priority?: string;
  }) => {
    try {
      await apiClient.tasks.create(taskData);
      router.push('/tasks');
      router.refresh(); // Refresh to update the task list
    } catch (err) {
      setError('Failed to create task. Please try again.');
      console.error('Error creating task:', err);
    }
  };

  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-6">
              <h1 className="text-2xl font-bold text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Create New Task
              </h1>
              <p className="mt-1 text-indigo-200">
                Fill out the form below to create a new task
              </p>
            </div>

            <div className="px-6 py-6">
              {error && (
                <div className="rounded-md bg-red-50 p-4 mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">{error}</h3>
                    </div>
                  </div>
                </div>
              )}

              <TaskForm
                onSubmit={handleSubmit}
                onCancel={() => router.push('/tasks')}
                submitButtonText="Create Task"
              />
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}