import { defineConfig } from 'vite';

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    lib: {
      entry: 'src/games_map.js',
      name: 'KreyolaGamesMap',
      formats: ['iife'],
      fileName: () => 'games_map.js',
      cssFileName: 'games_map',
    },
    outDir: '../assets/games_map',
    // Keep assets/games_map/index.html untouched beside the generated bundle.
    emptyOutDir: false,
  },
});
