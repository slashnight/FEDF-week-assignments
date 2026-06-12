import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configures the underlying build infrastructure parameters
export default defineConfig({
  plugins: [react()],
  test: {
    // Enables global test method utilities (describe, test, expect) across all testing scripts
    globals: true,
    environment: "jsdom"
  }
});
