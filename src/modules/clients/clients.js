import { bindCrudRealtime, unbindCrudRealtime } from '@/services/realtimeDispatcher';
import { useClientsStore } from '@/modules/clients/store/clients.store';
import { clientsLogic } from '@/modules/clients/clientsLogic';

let logicInitialized = false;

export default {
    key: 'clients',

    subscribe(channel) {
        if (!logicInitialized && typeof clientsLogic.init === 'function') {
            clientsLogic.init();
            logicInitialized = true;
        }
        bindCrudRealtime(channel, 'clients', useClientsStore);
    },

    unsubscribe(channel) {
        unbindCrudRealtime(channel, 'clients');
    }
};
