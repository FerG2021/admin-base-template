import dataRecordClients from '@/modules/clients/clients.dataRecord';

export default {
    enabled: true,
    title: 'Clientes',
    subtitle: '',
    allowCreate: true,
    pageSize: 25,
    dataRecord: dataRecordClients,
    tableProps: {
        headers: [
            {
                header: 'Nombre',
                field: 'name',
                sortable: true
            },
            {
                header: 'Teléfono',
                field: 'phone',
                sortable: true
            },
            {
                header: 'Mail',
                field: 'email',
                sortable: true
            },
            {
                header: 'Activo',
                field: 'isActive',
                sortable: true
            }
        ],
        sortedBy: {
            field: 'name',
            order: 1
        }
    },
    formFields: [
        {
            key: 'name',
            label: 'Nombre',
            type: 'text',
            required: true,
            placeholder: 'Ej. Juan Pérez'
        },
        { key: 'email', label: 'Email', type: 'email', placeholder: 'correo@ejemplo.com' },
        { key: 'phone', label: 'Teléfono', type: 'text', placeholder: '+54 9 ...' },
        { key: 'address', label: 'Dirección', type: 'text', placeholder: 'Calle y altura' },
        { key: 'is_active', label: 'Cliente activo', type: 'checkbox', default: true }
    ]
};
