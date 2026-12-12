const listeners = new Map();

export const APP_EVENTS = {
    NOTIFICATION_RECEIVED: 'app:notification-received',
    CLIENT_REALTIME_UPDATED: 'clients:realtime-updated'
};

export const eventBus = {
    on(eventName, callback) {
        if (!listeners.has(eventName)) {
            listeners.set(eventName, new Set());
        }
        listeners.get(eventName).add(callback);
    },

    off(eventName, callback) {
        if (!listeners.has(eventName)) {
            return;
        }
        listeners.get(eventName).delete(callback);
    },

    emit(eventName, payload) {
        if (!listeners.has(eventName)) {
            return;
        }
        listeners.get(eventName).forEach((callback) => callback(payload));
    }
};
