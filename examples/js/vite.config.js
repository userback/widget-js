import { defineConfig } from 'vite'; // eslint-disable-line

// https://vitejs.dev/config/
export default defineConfig({
    envDir: '../../',
    // Allow the docker-compose hostname used by the e2e Playwright container.
    preview: { allowedHosts: ['example-widget'] },
});
