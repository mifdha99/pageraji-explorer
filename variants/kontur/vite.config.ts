import { defineConfig } from 'vite';
export default defineConfig({
  base:'./',publicDir:false,
  build:{outDir:'../../docs/kontur',emptyOutDir:true,target:'es2022',chunkSizeWarningLimit:750}
});
