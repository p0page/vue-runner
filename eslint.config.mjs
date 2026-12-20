import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'docs/'] },
  js.configs.recommended,
  ...vue.configs['flat/vue2-essential'],
  {
    files: ['example/**/*.{js,vue}', 'src/**/*.js'],
    languageOptions: { globals: globals.browser },
    rules: {
      'no-new-func': 'error',
      'no-unused-expressions': 'error'
    }
  }
]
