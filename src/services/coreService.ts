import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/v1';

// Interfaces for type safety
interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

interface ApiError {
  message: string;
  statusCode?: number;
}

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    console.log('Sending login request with:', credentials);
    
    const response = await api.post<LoginResponse>('/login', credentials);
    
    console.log('Received response:', response);
    
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      console.log('Token stored successfully');
    }
    
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    
    if (axios.isAxiosError(error)) {
      console.error('Response data:', error.response?.data);
      console.error('Response status:', error.response?.status);
      
      const apiError: ApiError = {
        message: error.response?.data?.message || 'Login failed',
        statusCode: error.response?.status
      };
      throw apiError;
    }
    throw new Error('An unexpected error occurred');
  }
};

// Additional auth functions
export const logoutUser = (): void => {
  localStorage.removeItem('authToken');
  // You might want to redirect to login page here
};

export const getAuthToken = (): string | null => {
  return localStorage.getItem('authToken');
};