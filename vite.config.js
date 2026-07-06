import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],

    // Permite que los assets funcionen aunque el proyecto esté dentro de una subcarpeta.
    base: "./",
});