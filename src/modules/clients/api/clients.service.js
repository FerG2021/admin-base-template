import apiClient from '@/api/axios';

export const clientsService = {
    async getAll() {
        const { data } = await apiClient.get('/clients');
        return data;
    },

    async create(payload) {
        const { data } = await apiClient.post('/clients', payload);
        return data;
    },

    async update(id, payload) {
        const { data } = await apiClient.put(`/clients/${id}`, payload);
        return data;
    },

    async remove(id) {
        await apiClient.delete(`/clients/${id}`);
    }
};
