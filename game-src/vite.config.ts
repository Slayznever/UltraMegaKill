import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuration Vite : serveur accessible depuis l'aperçu, bundle du jeu chargé à la demande.
export default defineConfig({
  // Chemins relatifs : fonctionne à la racine comme dans un sous-dossier GitHub Pages.
  base: './',
  plugins: [react()],
  server: { host: '0.0.0.0', port: 3000, strictPort: true },
  preview: { host: '0.0.0.0', port: 3000, strictPort: true },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1600,
  },
});
