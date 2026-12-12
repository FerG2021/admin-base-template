import axios from 'axios';
import { useAuthStore } from '@/stores/auth';
import { useTenantStore } from '@/stores/tenant';
import router from '@/router/router';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
    }
});

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || '';
        const isAuthEndpoint = requestUrl.includes('/logout') || requestUrl.includes('/login');

        if (status === 401 && !isAuthEndpoint) {
            const authStore = useAuthStore();
            const tenantStore = useTenantStore();

            authStore.logout();
            tenantStore.resetTenant();

            if (router.currentRoute.value.name !== 'login') {
                router.push({ name: 'login' });
            }
        } else if (status === 403) {
            router.push({ name: 'forbidden' });
        }

        return Promise.reject(error);
    }
);

export default apiClient;
