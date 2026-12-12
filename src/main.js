import { createApp } from 'vue';
import { createPinia } from 'pinia';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css';
import './assets/styles/main.css';
import ToastService from 'primevue/toastservice';

import App from './App.vue';
import router from './router/router.js';
import { useTenantStore } from './stores/tenant';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.my-app-dark'
        }
    }
});
app.use(ToastService);

const tenantStore = useTenantStore(pinia);
tenantStore.applyTenantTheme();

app.mount('#app');
