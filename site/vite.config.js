import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// dist — обычная сборка; offline — один index.html, открывается двойным кликом.
// slides и slides-offline — то же самое для новой версии в виде слайдов (slides.html).
export default defineConfig(({ mode }) => {
  const off = mode === 'offline' || mode === 'slides-offline'
  const slides = mode.startsWith('slides')
  return {
    base: './',
    plugins: off ? [viteSingleFile({ removeViteModuleLoader: true })] : [],
    build: {
      outDir: slides ? (off ? 'dist-slides-offline' : 'dist-slides') : off ? 'dist-offline' : 'dist',
      ...(slides && { rollupOptions: { input: 'slides.html' } }),
      chunkSizeWarningLimit: 20000,
      assetsInlineLimit: off ? 1e8 : 4096,
      target: 'es2022',
    },
  }
})
