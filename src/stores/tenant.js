import { defineStore } from 'pinia';
import { loadAccountConfig } from '@/config/accounts/accounts.js';
import { getAllModuleRoutes, getResolvedModuleConfig } from '@/modules/modules.js';

function deepMerge(target, source) {
    const output = { ...target };

    for (const key of Object.keys(source || {})) {
        const sourceVal = source[key];
        const targetVal = target[key];

        if (
            sourceVal &&
            typeof sourceVal === 'object' &&
            !Array.isArray(sourceVal) &&
            targetVal &&
            typeof targetVal === 'object' &&
            !Array.isArray(targetVal)
        ) {
            output[key] = deepMerge(targetVal, sourceVal);
        } else {
            output[key] = sourceVal;
        }
    }

    return output;
}

export const useTenantStore = defineStore('tenant', {
    state: () => ({
        slug: null,
        account: null,
        enabledModules: [],
        moduleOverrides: {}
    }),

    getters: {
        hasTenant: (state) => !!state.slug && !!state.account?.tenant,
        currentTenant: (state) => state.account?.tenant || null,
        primaryColor: (state) => state.account?.tenant?.primaryColor || '#0F172A',
        textColor: (state) => state.account?.tenant?.textColor || '#FFFFFF',
        sidebarItems: (state) => {
            const routes = getAllModuleRoutes();

            return state.enabledModules
                .map((moduleKey) => {
                    const baseConfig = getResolvedModuleConfig(moduleKey, state.slug);
                    const config = deepMerge(baseConfig, state.moduleOverrides[moduleKey] || {});
                    const route = routes.find((entry) => entry.meta?.moduleKey === moduleKey);

                    if (config.enabled === false || config.showInSidebar === false || !route?.name) {
                        return null;
                    }

                    return {
                        ...config,
                        key: moduleKey,
                        moduleKey,
                        label: config.label || config.title || moduleKey,
                        icon: config.icon || 'pi pi-circle',
                        routeName: config.routeName || route.name
                    };
                })
                .filter(Boolean);
        },
        defaultRouteName() {
            return this.sidebarItems[0]?.routeName || 'forbidden';
        },
        isModuleEnabled: (state) => (moduleKey) => {
            return state.enabledModules.includes(moduleKey);
        },

        getModuleConfig:
            (state) =>
            (moduleKey, defaultConfig = {}) => {
                const baseConfig = getResolvedModuleConfig(moduleKey, state.slug);
                const override = state.moduleOverrides[moduleKey] || {};
                return deepMerge(deepMerge(baseConfig, defaultConfig), override);
            }
    },

    actions: {
        async loadTenant(slug) {
            const { account, modules } = await loadAccountConfig(slug);

            this.slug = slug;
            this.account = account;
            this.enabledModules = modules.enabled || [];
            this.moduleOverrides = modules.overrides || {};
            this.applyTenantTheme();
        },

        resetTenant() {
            this.slug = null;
            this.account = null;
            this.enabledModules = [];
            this.moduleOverrides = {};
            this.applyTenantTheme();
        },

        applyTenantTheme() {
            document.documentElement.style.setProperty('--tenant-primary', this.primaryColor);
            document.documentElement.style.setProperty('--tenant-text', this.textColor);
        }
    }
});
