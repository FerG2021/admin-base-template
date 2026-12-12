import { defineStore } from 'pinia';
import apiClient from '@/api/axios';
import { initEcho, disconnectEcho } from '@/services/echo';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('auth_token') || null,
        user: JSON.parse(localStorage.getItem('auth_user') || 'null'),
        tenant: JSON.parse(localStorage.getItem('auth_tenant') || 'null'),
        sessionVerified: false
    }),

    getters: {
        isAuthenticated: (state) => Boolean(state.token),
        tenantId: (state) => state.tenant?.id || state.user?.tenant_id || null
    },

    actions: {
        async login(credentials) {
            const { data } = await apiClient.post('/login', credentials);

            this.token = data.token;
            this.user = data.user;
            this.tenant = data.tenant;
            this.sessionVerified = true;

            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('auth_user', JSON.stringify(data.user));
            localStorage.setItem('auth_tenant', JSON.stringify(data.tenant));

            initEcho(this.token);

            return data;
        },

        async fetchMe() {
            const { data } = await apiClient.get('/me');

            // Soporta tanto { user, tenant } como User con relación tenant eager-loaded
            const user = data.user || data;
            const tenant = data.tenant || user?.tenant || null;

            if (!tenant || tenant.is_active === false) {
                throw new Error('La cuenta de la empresa se encuentra inactiva.');
            }

            this.user = user;
            this.tenant = tenant;
            this.sessionVerified = true;

            localStorage.setItem('auth_user', JSON.stringify(user));
            localStorage.setItem('auth_tenant', JSON.stringify(tenant));

            return { user, tenant };
        },

        async logout() {
            const currentToken = this.token;

            disconnectEcho();
            this.token = null;
            this.user = null;
            this.tenant = null;
            this.sessionVerified = false;

            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_user');
            localStorage.removeItem('auth_tenant');

            if (!currentToken) {
                return;
            }

            try {
                await apiClient.post(
                    '/logout',
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${currentToken}`
                        }
                    }
                );
            } catch {
                // Si el token ya expiró o fue revocado (401), la sesión local ya está limpia
            }
        },

        restoreEcho() {
            if (this.token) {
                initEcho(this.token);
            }
        }
    }
});
