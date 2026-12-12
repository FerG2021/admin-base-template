import { eventBus } from '@/services/eventBus';

const CRUD_ACTIONS = ['created', 'updated', 'deleted'];

export function bindCrudRealtime(channel, moduleKey, useStore) {
    CRUD_ACTIONS.forEach((action) => {
        const eventName = `${moduleKey}.${action}`;

        channel.listen(`.${eventName}`, (payload) => {
            // 1. Actualización automática del store CRUD
            const store = useStore();
            store.applyRealtimeUpdate({
                action: payload.action || action,
                item: payload.item
            });

            // 2. Re-emisión al EventBus para lógica personalizada del módulo
            eventBus.emit(eventName, payload);
        });
    });
}

export function unbindCrudRealtime(channel, moduleKey) {
    CRUD_ACTIONS.forEach((action) => {
        channel.stopListening(`.${moduleKey}.${action}`);
    });
}
