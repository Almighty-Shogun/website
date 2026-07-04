import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { preset } from '@basmilius/vite-preset';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        preset({
            cssModules: {
                classNames: 'mangled'
            }
        }),
        vue()
    ],

    resolve: {
        alias: {
            '@': resolve(import.meta.dirname, 'src/')
        }
    }
});
