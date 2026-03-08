import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@holoball': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'HoloBallArena',
      formats: ['es', 'cjs'],
      fileName: (format) => `holoball-arena.${format}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'three', 'fabricpet'],
    },
  },
});
