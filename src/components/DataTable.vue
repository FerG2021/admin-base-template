<script>
import Button from 'primevue/button';
import Card from 'primevue/card';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import CrudFormDialog from '@/components/CrudFormDialog.vue';
import DeleteConfirmDialog from '@/components/DeleteConfirmDialog.vue';

export default {
    name: 'DataTable',
    components: {
        PrimeButton: Button,
        PrimeCard: Card,
        PrimeDataTable: DataTable,
        Column,
        CrudFormDialog,
        DeleteConfirmDialog
    },
    props: {
        title: {
            type: String,
            default: ''
        },
        subtitle: {
            type: String,
            default: ''
        },
        items: {
            type: Array,
            required: true
        },
        loading: {
            type: Boolean,
            default: false
        },
        headers: {
            type: Array,
            default: () => []
        },
        fields: {
            type: Array,
            default: () => []
        },
        allowCreate: {
            type: Boolean,
            default: false
        },
        allowEdit: {
            type: Boolean,
            default: false
        },
        allowDelete: {
            type: Boolean,
            default: false
        },
        createLabel: {
            type: String,
            default: 'Crear'
        },
        createTitle: {
            type: String,
            default: 'Nuevo registro'
        },
        editTitle: {
            type: String,
            default: 'Editar registro'
        },
        deleteTitle: {
            type: String,
            default: 'Confirmar eliminación'
        },
        deleteMessage: {
            type: String,
            default: '¿Estás seguro de que querés eliminar'
        },
        itemLabelField: {
            type: String,
            default: 'name'
        },
        saving: {
            type: Boolean,
            default: false
        },
        deleting: {
            type: Boolean,
            default: false
        },
        emptyMessage: {
            type: String,
            default: 'No hay registros para mostrar.'
        },
        rows: {
            type: Number,
            default: 10
        },
        rowsPerPageOptions: {
            type: Array,
            default: () => [5, 10, 20, 50]
        },
        allowExport: {
            type: Boolean,
            default: false
        },
        exportLabel: {
            type: String,
            default: 'Exportar CSV'
        },
        exportFilename: {
            type: String,
            default: ''
        }
    },
    emits: ['save', 'delete'],
    data() {
        return {
            formVisible: false,
            deleteVisible: false,
            selectedItem: null
        };
    },
    computed: {
        formDialogTitle() {
            return this.selectedItem?.id ? this.editTitle : this.createTitle;
        },
        selectedItemLabel() {
            return this.selectedItem?.[this.itemLabelField] || '';
        },
        resolvedExportFilename() {
            if (this.exportFilename) {
                return this.exportFilename;
            }
            return this.title ? this.title.toLowerCase().replace(/\s+/g, '-') : 'export';
        }
    },
    methods: {
        openCreateDialog() {
            this.selectedItem = null;
            this.formVisible = true;
        },
        openEditDialog(item) {
            this.selectedItem = { ...item };
            this.formVisible = true;
        },
        openDeleteDialog(item) {
            this.selectedItem = item;
            this.deleteVisible = true;
        },
        handleFormSubmit(payload) {
            this.$emit('save', {
                id: this.selectedItem?.id || null,
                payload,
                done: () => {
                    this.formVisible = false;
                }
            });
        },
        handleDeleteConfirm() {
            if (!this.selectedItem?.id) {
                return;
            }
            this.$emit('delete', {
                item: this.selectedItem,
                done: () => {
                    this.deleteVisible = false;
                }
            });
        },
        exportCSV() {
            console.log('exportCSV');
            console.log('this.$refs', this.$refs);
            this.$refs.dt?.exportCSV();
        }
    }
};
</script>

<template>
    <PrimeCard class="data-table-container">
        <template #title>{{ title }}</template>
        <template #subtitle>{{ subtitle }}</template>
        <template #content>
            <div v-if="allowCreate || allowExport || $slots.toolbar" class="table-toolbar">
                <slot name="toolbar" />
                <PrimeButton
                    v-if="allowExport"
                    :label="exportLabel"
                    icon="pi pi-download"
                    severity="secondary"
                    outlined
                    @click="exportCSV"
                />
                <PrimeButton
                    v-if="allowCreate"
                    :label="createLabel"
                    icon="pi pi-plus"
                    @click="openCreateDialog"
                />
            </div>

            <PrimeDataTable
                ref="dt"
                :value="items"
                :loading="loading"
                paginator
                :rows="rows"
                :rowsPerPageOptions="rowsPerPageOptions"
                stripedRows
                scrollable
                scrollHeight="flex"
                class="data-table"
                sortField="name"
                :sortOrder="1"
            >
                <Column
                    v-for="column in headers"
                    :key="column.field"
                    :header="column.header"
                    :field="column.field"
                    :sortable="column.sortable"
                    style="width: 1px"
                >
                    <template #body="{ data }">
                        <slot
                            :name="`cell-${column.field}`"
                            :data="data"
                            :value="data[column.field]"
                        >
                            {{ data[column.field] }}
                        </slot>
                    </template>
                </Column>

                <Column
                    v-if="allowEdit || allowDelete"
                    class="actions-column"
                    style="width: 1%; white-space: nowrap"
                >
                    <template #body="{ data }">
                        <div class="row-actions">
                            <PrimeButton
                                v-if="allowEdit"
                                icon="pi pi-pencil"
                                text
                                rounded
                                aria-label="Editar registro"
                                @click="openEditDialog(data)"
                            />
                            <PrimeButton
                                v-if="allowDelete"
                                icon="pi pi-trash"
                                text
                                rounded
                                severity="danger"
                                aria-label="Eliminar registro"
                                @click="openDeleteDialog(data)"
                            />
                        </div>
                    </template>
                </Column>

                <template #empty>{{ emptyMessage }}</template>
            </PrimeDataTable>

            <CrudFormDialog
                v-if="allowCreate || allowEdit"
                v-model:visible="formVisible"
                :exportable="false"
                :title="formDialogTitle"
                :fields="fields"
                :initial-data="selectedItem"
                :loading="saving"
                @submit="handleFormSubmit"
            />

            <DeleteConfirmDialog
                v-if="allowDelete"
                v-model:visible="deleteVisible"
                :title="deleteTitle"
                :message="deleteMessage"
                :item-label="selectedItemLabel"
                :loading="deleting"
                @confirm="handleDeleteConfirm"
            />
        </template>
    </PrimeCard>
</template>

<style lang="scss" scoped>
.data-table-container {
    height: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;

    :deep(.p-card-body) {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-height: 0;
    }

    :deep(.p-card-content) {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-height: 0;
    }

    .data-table {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-height: 0;
    }
}

.table-toolbar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    flex-shrink: 0;
}

.row-actions {
    display: flex;
    align-items: center;
    gap: 0.25rem;
}
</style>
