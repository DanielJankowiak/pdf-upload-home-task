import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react()],
	test: {
		globals: true, // Allows us to use describe/it/expect without importing them
		environment: "jsdom", // Simulates the browser
		setupFiles: "./src/setupTests.ts", // Runs before our tests
	},
});
