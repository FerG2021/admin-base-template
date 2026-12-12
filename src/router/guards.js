import { useAuthStore } from '@/stores/auth';
import { useTenantStore } from '@/stores/tenant';

export function setupRouterGuards(router) {
    router.beforeEach(async (to) => {
        const authStore = useAuthStore();
        const tenantStore = useTenantStore();

        if (authStore.isAuthenticated && !authStore.sessionVerified) {
            try {
                await authStore.fetchMe();
            } catch {
                await authStore.logout();
                tenantStore.resetTenant();
                return { name: 'login' };
            }
        }

        if (authStore.isAuthenticated && !tenantStore.hasTenant) {
            const slug = authStore.tenant?.slug;

            if (slug) {
                try {
                    await tenantStore.loadTenant(slug);
                    authStore.restoreEcho();
                } catch {
                    await authStore.logout();
                    tenantStore.resetTenant();
                    return { name: 'login' };
                }
            } else {
                await authStore.logout();
                tenantStore.resetTenant();
                return { name: 'login' };
            }
        }

        if (to.meta.requiresAuth && !authStore.isAuthenticated) {
            return { name: 'login' };
        }

        if (to.meta.guestOnly && authStore.isAuthenticated && tenantStore.hasTenant) {
            return { name: tenantStore.defaultRouteName };
        }

        if (to.meta.requiresTenant && !tenantStore.hasTenant) {
            await authStore.logout();
            tenantStore.resetTenant();
            return { name: 'login' };
        }

        if (to.meta.moduleKey && !tenantStore.isModuleEnabled(to.meta.moduleKey)) {
            return { name: 'forbidden' };
        }

        return true;
    });
}
