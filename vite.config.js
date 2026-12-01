import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// If you deploy to GitHub Pages at https://<user>.github.io/<repo>/,
// set base: '/<repo>/'. Every image and the resume link follow it automatically.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
