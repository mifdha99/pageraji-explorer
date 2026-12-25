import { readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // docs/geo100 and docs/geo100-cinema are independent Pages sites.
  build: { outDir: 'docs', emptyOutDir: false, target: 'es2022', chunkSizeWarningLimit: 650 },
  plugins: [{
    name: 'remove-stale-game-chunks',
    apply: 'build',
    writeBundle({ dir }, bundle) {
      if (!dir) return;
      const assets = join(dir, 'assets');
      for (const file of readdirSync(assets)) {
        if (/^(index|cpu|world|tiles)-[\w-]{8}\.(js|css)$/.test(file) && !bundle['assets/' + file]) {
          unlinkSync(join(assets, file));
        }
      }
    },
  }],
});
