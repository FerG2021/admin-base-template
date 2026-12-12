import { useClientsStore } from '@/modules/clients/store/clients.store';
import { eventBus, APP_EVENTS } from '@/services/eventBus';

export const clientsLogic = {
    init() {
        eventBus.on('clients.created', ({ item }) => {
            eventBus.emit(APP_EVENTS.NOTIFICATION_RECEIVED, {
                message: `Nuevo cliente registrado: ${item?.name || ''}`
            });
        });
    },

    async loadAll() {
        const clientsStore = useClientsStore();
        return await clientsStore.fetchAll();
    },

    async save(clientId, payload) {
        const clientsStore = useClientsStore();
        if (clientId) {
            return await clientsStore.updateItem(clientId, payload);
        }
        return await clientsStore.createItem(payload);
    },

    async remove(clientId) {
        const clientsStore = useClientsStore();
        return await clientsStore.deleteItem(clientId);
    }
};
