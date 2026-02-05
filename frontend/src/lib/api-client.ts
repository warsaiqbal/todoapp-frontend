// frontend/src/lib/api-client.ts
import { useAuth } from '@/hooks/use-auth';

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

// Generic API request function
export const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<any> => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Get auth token if available
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth-token') : null;

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    // Handle different response statuses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    // For successful responses, return parsed JSON
    return await response.json();
  } catch (error) {
    console.error(`API request failed: ${url}`, error);
    throw error;
  }
};

// Specific API methods
export const apiClient = {
  // Authentication endpoints would be handled separately with auth library
  // Task-related endpoints
  tasks: {
    getAll: (filters?: { status?: string; priority?: string; search?: string }) => 
      apiRequest('/tasks', { 
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }),
    
    getById: (id: string) => 
      apiRequest(`/tasks/${id}`, { method: 'GET' }),
    
    create: (taskData: { title: string; description?: string; dueDate?: string; priority?: string }) => 
      apiRequest('/tasks', { 
        method: 'POST', 
        body: JSON.stringify(taskData) 
      }),
    
    update: (id: string, taskData: Partial<{ title: string; description?: string; dueDate?: string; priority?: string; completed?: boolean }>) => 
      apiRequest(`/tasks/${id}`, { 
        method: 'PUT', 
        body: JSON.stringify(taskData) 
      }),
    
    toggleComplete: (id: string, completed: boolean) => 
      apiRequest(`/tasks/${id}/complete`, { 
        method: 'PATCH', 
        body: JSON.stringify({ completed }) 
      }),
    
    delete: (id: string) => 
      apiRequest(`/tasks/${id}`, { method: 'DELETE' }),
  },
};