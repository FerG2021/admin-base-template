import { createCrudStore } from '@/stores/createCrudStore';
import { clientsService } from '@/modules/clients/api/clients.service';
import ClientDataRecord from '@/modules/clients/clients.dataRecord';

export const useClientsStore = createCrudStore({
    id: 'clients',
    moduleKey: 'clients',
    service: clientsService,
    defaultDataRecord: ClientDataRecord
});
