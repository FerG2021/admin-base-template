<template>
    <PrimeDialog
        :visible="visible"
        :header="title"
        :style="{ width: '26rem' }"
        modal
        :closable="!loading"
        @update:visible="handleClose"
    >
        <div class="confirm-body">
            <i class="pi pi-exclamation-triangle warning-icon"></i>
            <span>
                {{ message }}
                <strong v-if="itemLabel">{{ itemLabel }}</strong>?
            </span>
        </div>

        <template #footer>
            <PrimeButton
                label="Cancelar"
                severity="secondary"
                text
                :disabled="loading"
                @click="handleClose"
            />
            <PrimeButton
                label="Eliminar"
                severity="danger"
                :loading="loading"
                @click="handleConfirm"
            />
        </template>
    </PrimeDialog>
</template>

<script>
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';

export default {
    name: 'DeleteConfirmDialog',

    components: {
        PrimeDialog: Dialog,
        PrimeButton: Button
    },

    props: {
        visible: {
            type: Boolean,
            required: true
        },
        title: {
            type: String,
            default: 'Confirmar eliminación'
        },
        message: {
            type: String,
            default: '¿Estás seguro de que querés eliminar'
        },
        itemLabel: {
            type: String,
            default: ''
        },
        loading: {
            type: Boolean,
            default: false
        }
    },

    emits: ['update:visible', 'confirm'],

    methods: {
        handleClose() {
            if (!this.loading) {
                this.$emit('update:visible', false);
            }
        },

        handleConfirm() {
            this.$emit('confirm');
        }
    }
};
</script>

<style scoped>
.confirm-body {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0;
}

.warning-icon {
    font-size: 1.75rem;
    color: var(--p-orange-500, #f97316);
}
</style>
