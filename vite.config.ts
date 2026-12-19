import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const STATIC_ROUTES = [
  'projets',
  'parcours',
  'competences',
  'atelier',
  'contact',
  'projets/stage-tokyo-tft',
  'projets/ptut-ims-brasures',
  'projets/radiogoniometre-hb9cv',
  'projets/sdr-ic705-graves',
  'projets/radar-wifi-csi-esp32',
  'projets/vna-modelisation-rf-usimmics',
  'projets/digitalexpress-plateforme-ia',
  'projets/maif-pipeline-ia-video',
  'projets/aquastat-esp32',
  'projets/jrc-mj-pcb-simavr',
  'projets/programmateur-spi-esp32-paillasse',
  'projets/maintenance-amdec-fta',
  'projets/packaging-encres-microelectronique',
  'projets/station-meteo-stm32-lora',
  'projets/mille-sabords-vision-rl',
  'projets/robot-sumo',
  'projets/kart-helice',
  'projets/thermometre-bain',
  'projets/rafale-slr',
  'projets/flipper-addams-family',
  'projets/iot-enphase-gpu',
  'projets/saas-solvia',
  'projets/agents-autonomes-ia',
  'projets/analyseur-marche-hypixel',
];

function githubPagesStaticRoutes(): Plugin {
  return {
    name: 'github-pages-static-routes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) return;

      const html = fs.readFileSync(indexHtml, 'utf8');
      fs.writeFileSync(path.join(distDir, '404.html'), html);
      fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

      for (const route of STATIC_ROUTES) {
        const targetDir = path.join(distDir, route);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html);
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), githubPagesStaticRoutes()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-three': ['three'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
