<script>
import { mapActions } from 'pinia';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Message from 'primevue/message';
import { useAuthStore } from '@/stores/auth';
import { useTenantStore } from '@/stores/tenant';
import ArkaDigital from './img/arka-digital.svg';

export default {
    name: 'LoginView',
    components: {
        PrimeCard: Card,
        InputText,
        Password,
        PrimeButton: Button,
        Message
    },
    data() {
        return {
            form: {
                username: '',
                password: ''
            },
            loading: false,
            errorMsg: '',
            ArkaDigital
        };
    },
    computed: {
        disabledEnterButton() {
            return !this.form.username || !this.form.password || this.loading;
        }
    },
    methods: {
        ...mapActions(useAuthStore, ['login']),
        ...mapActions(useTenantStore, ['loadTenant']),
        async handleLogin() {
            this.loading = true;
            this.errorMsg = '';
            try {
                const response = await this.login(this.form);
                await this.loadTenant(response.tenant?.slug);
                this.$router.push({ name: useTenantStore().defaultRouteName });
            } catch (err) {
                this.errorMsg =
                    err.response?.data?.message || err.message || 'Credenciales inválidas';
            } finally {
                this.loading = false;
            }
        }
    }
};
</script>

<template>
    <div class="login-container">
        <PrimeCard class="login-card">
            <!-- <template #title>Iniciar sesión</template> -->
            <template #content>
                <div class="logo-container">
                    <img :src="ArkaDigital" alt="Arka Digital" class="logo" />
                    <div class="title-container">
                        <div class="title">Arka Digital</div>
                        <div class="subtitle">Panel de gestión</div>
                    </div>
                </div>

                <div class="info-container">
                    <div class="info-title">Iniciar sesión</div>
                    <div class="info-subtitle">
                        Ingresá con tus credenciales para acceder a tu panel
                    </div>
                </div>

                <form class="login-form" @submit.prevent="handleLogin">
                    <div class="field">
                        <label for="username">Usuario</label>
                        <InputText
                            id="username"
                            v-model="form.username"
                            type="text"
                            placeholder="Usuario"
                            fluid
                            required
                        />
                    </div>

                    <div class="field">
                        <label for="password">Contraseña</label>
                        <Password
                            id="password"
                            v-model="form.password"
                            :feedback="false"
                            fluid
                            required
                            toggleMask
                            placeholder="Cotnraseña"
                        />
                    </div>

                    <Message v-if="errorMsg" severity="error" :closable="false">{{
                        errorMsg
                    }}</Message>

                    <PrimeButton
                        type="submit"
                        label="Ingresar"
                        :loading="loading"
                        fluid
                        :disabled="disabledEnterButton"
                    />
                </form>
            </template>
        </PrimeCard>
    </div>
</template>

<style scoped>
.login-container {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100dvh;
    overflow-y: auto;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background-image:
        linear-gradient(rgba(15, 23, 42, 0.45), rgba(15, 23, 42, 0.45)),
        url('./img/background.jpeg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}
.login-card {
    /* border: 1px solid red; */
    border-top: 4px solid #6acfaf;
    display: flex;
    flex-direction: column;
    width: 400px;
    .logo-container {
        display: flex;
        justify-content: center;
        margin-bottom: 1rem;
        .logo {
            /* border: 1px solid red; */
            height: 100px;
        }
        .title-container {
            /* border: 1px solid red; */
            height: 100px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            .title {
                font-size: 1.5rem;
                font-weight: bold;
            }
            .subtitle {
                font-size: 1rem;
                color: #666;
            }
        }
    }
    .info-container {
        /* border: 1px solid red; */
        text-align: center;
        margin-bottom: 1rem;
        .info-title {
            /* border: 1px solid red; */
            font-size: 1rem;
            font-weight: bold;
        }
        .info-subtitle {
            /* border: 1px solid red; */
            font-size: 0.8rem;
        }
    }

    .login-form {
        /* border: 1px solid red; */
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}
</style>
