import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  cacheDir: path.resolve(__dirname, "node_modules/.vite/frontend"),
  server: {
    host: "::",
    port: 8080,
    strictPort: true,
    open: "http://localhost:8080",
    hmr: {
      overlay: false,
    },
  },
  preview: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom", "@tanstack/react-query"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return undefined;
          }

          if (
            id.includes("react/") ||
            id.includes("react-dom") ||
            id.includes("scheduler") ||
            id.includes("react-router")
          ) {
            return "react-vendor";
          }
          if (id.includes("jspdf")) {
            return "pdf-export";
          }
          if (id.includes("html2canvas")) {
            return "html-capture";
          }
          if (id.includes("docx")) {
            return "docx-export";
          }
          if (id.includes("recharts")) {
            return "charts";
          }
          if (id.includes("lucide-react")) {
            return "icons";
          }
          if (id.includes("@hookform") || id.includes("zod")) {
            return "forms";
          }
          if (id.includes("date-fns")) {
            return "date-utils";
          }
          if (id.includes("@radix-ui")) {
            return "radix-ui";
          }
          if (id.includes("@tanstack/react-query")) {
            return "query";
          }

          return "vendor";
        },
      },
    },
  },
}));
