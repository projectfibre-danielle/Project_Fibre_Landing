import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

function copyStaticExtras() {
  return {
    name: 'copy-static-extras',
    closeBundle() {
      const distDir = path.resolve('dist');
      const distAssetsDir = path.join(distDir, 'assets');
      fs.mkdirSync(distAssetsDir, { recursive: true });

      if (fs.existsSync('assets/logo.png')) {
        fs.copyFileSync('assets/logo.png', path.join(distAssetsDir, 'logo.png'));
      }
      if (fs.existsSync('CNAME')) {
        fs.copyFileSync('CNAME', path.join(distDir, 'CNAME'));
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [copyStaticExtras()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
