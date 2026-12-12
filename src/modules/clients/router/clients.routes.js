export default [
    {
        path: 'clients',
        name: 'clients-list',
        component: () => import('../views/ClientsListView.vue'),
        meta: {
            moduleKey: 'clients'
        }
    }
];
