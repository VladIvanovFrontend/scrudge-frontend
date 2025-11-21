import svgr from 'vite-plugin-svgr';
import {ViteEjsPlugin} from 'vite-plugin-ejs';
import {defineConfig} from 'vite';
import {fileURLToPath} from 'url';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        ViteEjsPlugin(config => ({
            title: config.env.VITE_APP_TITLE,
        })),
        svgr(),
    ],
    css: {
        devSourcemap: true,
    },
    resolve: {
        alias: {
            '~': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    server: {
        port: 3003,
    },
});
