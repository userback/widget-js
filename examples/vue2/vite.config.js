import vue from '@vitejs/plugin-vue2'; // eslint-disable-line

// https://vitejs.dev/config/
export default {
    plugins: [vue()],
    envDir: '../../',
    // Allow the docker-compose hostname used by the e2e Playwright container.
    preview: { allowedHosts: ['example-vue2'] },
};
