import App from './App.vue';
import { createApp } from 'vue';
import * as icons from '@/icons';
import { router } from '@/router';
import { registerIcons } from '@/utils';

import '@/assets/scss/index.scss';

registerIcons(icons);

createApp(App)
    .use(router)
    .mount('#app');
