import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const src = path.resolve(__dirname, 'src');

export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'REACT_APP_'],
  resolve: {
    alias: {
      pages: path.join(src, 'pages'),
      styles: path.join(src, 'styles'),
      components: path.join(src, 'components'),
      hooks: path.join(src, 'hooks'),
      utils: path.join(src, 'utils'),
      assets: path.join(src, 'assets'),
      typings: path.join(src, 'typings'),
    },
  },
  build: {
    outDir: 'build',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
  },
});
