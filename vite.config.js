import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'pages/about.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        home: resolve(__dirname, 'pages/home.html'),
        portfolio: resolve(__dirname, 'pages/portfolio.html'),
        tech: resolve(__dirname, 'pages/tech.html'),
      },
    },
  },
});
