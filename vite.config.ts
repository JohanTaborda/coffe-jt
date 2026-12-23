/// <reference types="vitest/config" />
import { defineConfig } from 'vite';

export default defineConfig({
  // La vista previa de Proyectos entra al contenedor desde otro host (no localhost)
  // y Vite bloquea hosts desconocidos. Solo aplica al servidor de desarrollo y de
  // vista previa; no afecta al build.
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    restoreMocks: true,
  },
});
