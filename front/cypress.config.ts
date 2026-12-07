import { defineConfig } from "cypress";

export default defineConfig({
    allowCypressEnv: false,
    video: true,
    e2e: {
        baseUrl: "http://localhost:5173",
        viewportWidth: 1280,
        viewportHeight: 720,

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        setupNodeEvents(_on, _config) {
            // implement node event listeners here
        },
    },
});
