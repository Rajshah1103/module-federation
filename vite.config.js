import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    federation({
      name: "jdmEditor",
      filename: "remoteEntry.js",
      exposes: {
        "./JdmEditorWrapper": "./src/components/JdmEditorWrapper.jsx",
        "./TestFile": "./src/components/TestFile.jsx",
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.2.0",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.2.0",
        },
        "react/jsx-runtime": {
          singleton: true,
        },
      },
    }),
    react(),
  ],

  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false, // Change to false to avoid CSS issues
    outDir: "build",
  },
  optimizeDeps: {
    exclude: ["react", "react-dom"],
  },

  server: {
    port: 5001,
  },
});
