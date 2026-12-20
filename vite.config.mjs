import vue from '@vitejs/plugin-vue2'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  const minified = mode === 'lib-min'
  const library = mode === 'lib' || minified

  return {
    base: './',
    plugins: [vue()],
    resolve: library ? undefined : {
      alias: [{ find: /^vue$/, replacement: 'vue/dist/vue.esm.js' }]
    },
    build: library ? {
      copyPublicDir: false,
      emptyOutDir: !minified,
      minify: minified,
      lib: {
        entry: 'src/index.js',
        name: 'vue-runner',
        formats: minified ? ['umd'] : ['cjs', 'umd'],
        fileName: format => {
          if (format === 'cjs') return 'vue-runner.common.js'
          return minified ? 'vue-runner.umd.min.js' : 'vue-runner.umd.js'
        }
      },
      rollupOptions: {
        external: ['vue'],
        output: { globals: { vue: 'Vue' } }
      }
    } : { outDir: 'docs' },
    test: { environment: 'happy-dom' }
  }
})
