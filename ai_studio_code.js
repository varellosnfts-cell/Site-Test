import { defineConfig } from 'vite'

export default defineConfig({
  // Projenin kök dizininde çalıştığını belirtir
  base: './', 
  server: {
    // Proje başladığında tarayıcıyı otomatik açar
    open: true,
    port: 3000
  },
  build: {
    // Çıktı klasörü
    outDir: 'dist',
    assetsDir: 'assets'
  }
})