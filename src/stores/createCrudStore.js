import { defineStore } from 'pinia';
import { useTenantStore } from '@/stores/tenant';
import DataRecord from '@/core/DataRecord';

export function createCrudStore({
    id,
    moduleKey,
    service,
    defaultDataRecord = DataRecord,
    extraState = () => ({}),
    extraGetters = {},
    extraActions = {}
}) {
    function getRecordClass() {
        const tenantStore = useTenantStore();
        return tenantStore.getModuleConfig(moduleKey)?.dataRecord || defaultDataRecord;
    }

    return defineStore(id, {
        state: () => ({
            items: [],
            loading: false,
            ...extraState()
        }),

        getters: {
            ...extraGetters
        },

        actions: {
            async fetchAll() {
                this.loading = true;
                try {
                    const rawItems = await service.getAll();
                    this.items = getRecordClass().fromList(rawItems);
                } finally {
                    this.loading = false;
                }
            },

            async createItem(payload) {
                const created = await service.create(payload);
                const record = getRecordClass().from(created);
                this.items.unshift(record);
                return record;
            },

            async updateItem(itemId, payload) {
                const updated = await service.update(itemId, payload);
                const record = getRecordClass().from(updated);
                const index = this.items.findIndex((item) => item.id === itemId);
                if (index !== -1) {
                    this.items.splice(index, 1, record);
                }
                return record;
            },

            async deleteItem(itemId) {
                await service.remove(itemId);
                this.items = this.items.filter((item) => item.id !== itemId);
            },

            applyRealtimeUpdate({ action, item }) {
                const record = getRecordClass().from(item);
                if (!record) {
                    return;
                }

                if (action === 'created') {
                    const exists = this.items.some((i) => i.id === record.id);
                    if (!exists) {
                        this.items.unshift(record);
                    }
                } else if (action === 'updated') {
                    const index = this.items.findIndex((i) => i.id === record.id);
                    if (index !== -1) {
                        this.items.splice(index, 1, record);
                    }
                } else if (action === 'deleted') {
                    this.items = this.items.filter((i) => i.id !== record.id);
                }
            },

            ...extraActions
        }
    });
}
