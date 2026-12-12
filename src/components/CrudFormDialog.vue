<template>
    <PrimeDialog
        :visible="visible"
        :header="dialogTitle"
        :style="{ width: width }"
        modal
        :closable="!loading"
        @update:visible="handleClose"
    >
        <form id="crud-generic-form" class="crud-form" @submit.prevent="handleSubmit">
            <div v-for="field in fields" :key="field.key" class="field">
                <label v-if="field.type !== 'checkbox'" :for="field.key">
                    {{ field.label }}
                    <span v-if="field.required" class="required">*</span>
                </label>

                <InputText
                    v-if="!field.type || field.type === 'text' || field.type === 'email'"
                    :id="field.key"
                    v-model="formData[field.key]"
                    :type="field.type || 'text'"
                    :placeholder="field.placeholder || ''"
                    :required="field.required"
                    fluid
                />

                <PrimeTextarea
                    v-else-if="field.type === 'textarea'"
                    :id="field.key"
                    v-model="formData[field.key]"
                    :placeholder="field.placeholder || ''"
                    :required="field.required"
                    rows="3"
                    fluid
                />

                <div v-else-if="field.type === 'checkbox'" class="checkbox-field">
                    <PrimeCheckbox :inputId="field.key" v-model="formData[field.key]" binary />
                    <label :for="field.key">{{ field.label }}</label>
                </div>
            </div>
        </form>

        <template #footer>
            <PrimeButton
                label="Cancelar"
                severity="secondary"
                text
                :disabled="loading"
                @click="handleClose"
            />
            <PrimeButton
                type="submit"
                form="crud-generic-form"
                :label="isEditMode ? 'Guardar cambios' : 'Crear'"
                :loading="loading"
            />
        </template>
    </PrimeDialog>
</template>

<script>
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';

export default {
    name: 'CrudFormDialog',

    components: {
        PrimeDialog: Dialog,
        InputText,
        PrimeTextarea: Textarea,
        PrimeCheckbox: Checkbox,
        PrimeButton: Button
    },

    props: {
        visible: {
            type: Boolean,
            required: true
        },
        title: {
            type: String,
            default: ''
        },
        fields: {
            type: Array,
            required: true
        },
        initialData: {
            type: Object,
            default: null
        },
        loading: {
            type: Boolean,
            default: false
        },
        width: {
            type: String,
            default: '30rem'
        }
    },

    emits: ['update:visible', 'submit'],

    data() {
        return {
            formData: {}
        };
    },

    computed: {
        isEditMode() {
            return Boolean(this.initialData && this.initialData.id);
        },
        dialogTitle() {
            if (this.title) {
                return this.title;
            }
            return this.isEditMode ? 'Editar registro' : 'Nuevo registro';
        }
    },

    watch: {
        visible(isOpen) {
            if (isOpen) {
                this.initForm();
            }
        }
    },

    methods: {
        initForm() {
            const values = {};
            this.fields.forEach((field) => {
                if (this.initialData && this.initialData[field.key] !== undefined) {
                    values[field.key] = this.initialData[field.key];
                } else if (field.default !== undefined) {
                    values[field.key] = field.default;
                } else {
                    values[field.key] = field.type === 'checkbox' ? false : '';
                }
            });
            this.formData = values;
        },

        handleClose() {
            if (!this.loading) {
                this.$emit('update:visible', false);
            }
        },

        handleSubmit() {
            this.$emit('submit', { ...this.formData });
        }
    }
};
</script>

<style scoped>
.crud-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-top: 0.5rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.checkbox-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.required {
    color: var(--p-red-500, #ef4444);
}
</style>
