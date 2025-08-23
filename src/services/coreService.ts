    import axios from 'axios';
    const API_BASE_URL = 'http://localhost:3000/api/v1';

    interface LoginCredentials {
    email: string;
    password: string;
    }
    interface User {
    _id: string;
    name: string;
    email: string;
    password: string;
    phone: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
    }
    interface LoginResponse {
    success: boolean;
    message: string;
    data: User;
    token?: string;
    }
    interface ApiError {
    message: string;
    statusCode?: number;
    }
    const api = axios.create({
    baseURL: API_BASE_URL,
    });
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
    api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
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
        const token = response.data.token || response.headers.authorization;
        if (token) {
        localStorage.setItem('authToken', token);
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
    export const logoutUser = (): void => {
    localStorage.removeItem('authToken');
    window.location.href = '/login';
    };
    export const getAuthToken = (): string | null => {
    return localStorage.getItem('authToken');
    };
    export const getCurrentUser = (): User | null => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
    };
    export const setCurrentUser = (user: User): void => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    };