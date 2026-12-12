import dataRecordClients from '@/modules/clients/clients.dataRecord';

export default {
    label: 'Clientes',
    icon: 'pi pi-users',
    description: 'Administración de clientes',
    showInSidebar: true,
    title: 'Clientes',
    subtitle: 'Gestión de clientes',
    allowCreate: true,
    pageSize: 15,
    dataRecord: dataRecordClients
};
