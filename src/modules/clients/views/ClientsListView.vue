<script>
import { mapActions, mapState } from 'pinia';
import { useTenantStore } from '@/stores/tenant';
import { useClientsStore } from '../store/clients.store.js';
import DataTable from '@/components/DataTable.vue';

export default {
    name: 'ClientsView',
    components: {
        DataTable
    },
    data() {
        return {
            saving: false,
            deleting: false
        };
    },
    computed: {
        ...mapState(useClientsStore, ['items', 'loading']),
        ...mapState(useTenantStore, ['getModuleConfig']),
        moduleConfig() {
            return this.getModuleConfig('clients');
        },
        headers() {
            return this.moduleConfig.tableProps.headers || [];
        },
        formFields() {
            return this.moduleConfig.formFields || [];
        },
        sortedBy() {
            return this.moduleConfig.tableProps.sortedBy;
        }
    },
    mounted() {
        this.fetchAll();
    },
    methods: {
        ...mapActions(useClientsStore, ['fetchAll', 'createItem', 'updateItem', 'deleteItem']),

        async handleSaveClient({ id, payload, done }) {
            this.saving = true;
            try {
                if (id) {
                    await this.updateItem(id, payload);
                    this.$toast.add({
                        severity: 'success',
                        summary: 'Actualizado',
                        detail: 'Cliente actualizado',
                        life: 3000
                    });
                } else {
                    await this.createItem(payload);
                    this.$toast.add({
                        severity: 'success',
                        summary: 'Creado',
                        detail: 'Cliente creado',
                        life: 3000
                    });
                }
                done();
            } catch (err) {
                this.$toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: err.response?.data?.message || 'No se pudo guardar el cliente',
                    life: 4000
                });
            } finally {
                this.saving = false;
            }
        },

        async handleDeleteClient({ item, done }) {
            this.deleting = true;
            try {
                await this.deleteItem(item.id);
                this.$toast.add({
                    severity: 'success',
                    summary: 'Eliminado',
                    detail: 'Cliente eliminado',
                    life: 3000
                });
                done();
            } catch (err) {
                this.$toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: err.response?.data?.message || 'No se pudo eliminar el cliente',
                    life: 4000
                });
            } finally {
                this.deleting = false;
            }
        }
    }
};
</script>

<template>
    <DataTable
        :title="moduleConfig.title"
        :subtitle="moduleConfig.subtitle"
        :items="items"
        :loading="loading"
        :headers="headers"
        :sortedBy="sortedBy"
        :fields="formFields"
        :rows="moduleConfig.pageSize || 10"
        :allow-create="moduleConfig.allowCreate"
        :allow-edit="moduleConfig.allowEdit ?? true"
        :allow-delete="moduleConfig.allowDelete ?? true"
        :allow-export="moduleConfig.allowExport ?? true"
        export-label="Exportar CSV"
        export-filename="clientes.csv"
        create-label="Nuevo cliente"
        create-title="Nuevo cliente"
        edit-title="Editar cliente"
        :saving="saving"
        :deleting="deleting"
        @save="handleSaveClient"
        @delete="handleDeleteClient"
    />
</template>
