import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import { withVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'

export default withVueTs(
  pluginVue.configs['flat/strongly-recommended'],
  vueTsConfigs.recommended,
  {
    files: ['**/*.{ts,tsx,vue}'],
    languageOptions: {
      ecmaVersion: 2021,
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'quotes': ['warn', 'single'],
      'vue/no-multiple-template-root': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  {
    files: ['**/__tests__/**/*.{j,t}s?(x)'],
    languageOptions: {
      globals: globals.jest,
    },
  },
  {
    files: ['__tests__/e2e/**/*.{j,t}s'],
    languageOptions: {
      globals: { ...globals.mocha, cy: 'readonly', Cypress: 'readonly' },
    },
    rules: {
      strict: 'off',
    },
  },
  {
    ignores: ['dist/**', 'node_modules/**', 'tailwind.config.js', 'postcss.config.js'],
  },
)
