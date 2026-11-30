import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  // Caminhos relativos: o build funciona em qualquer host
  // (GitHub Pages em /portfolio/, Netlify, Vercel ou um domínio próprio).
  base: './',
  // Qualidade por defeito do sharp: AVIF 50 e WebP 80 (visualmente equivalentes;
  // o AVIF fica ~30-40% mais leve). As larguras estão em src/lib/images.js.
  plugins: [react(), imagetools()],
});
