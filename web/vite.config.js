import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Runtime JSX automatique aussi sous vitest (sinon « React is not defined »).
  esbuild: { jsx: "automatic", jsxImportSource: "react" },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    maxWorkers: 4,
    // Aucun vrai client Supabase dans les tests.
    env: { VITE_SUPABASE_URL: "", VITE_SUPABASE_ANON_KEY: "" },
  },
});
