import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    lib: {
      entry: 'src/main.jsx',
      name: 'KreyolaOrb',
      formats: ['iife'],
      fileName: () => 'orb.js',
      cssFileName: 'orb',
    },
    outDir: '../assets/orb_ui',
    // The Flutter host page lives beside the generated bundle.
    emptyOutDir: false,
  },
});
