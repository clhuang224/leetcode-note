import { defineConfig, globalIgnores } from 'eslint/config'
import eslintJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import eslintMarkdown from '@eslint/markdown'
import eslintYml from 'eslint-plugin-yml'

export default defineConfig([
  globalIgnores(['node_modules', 'pnpm-lock.yaml', 'src/**/solutions/**']),
  {
    files: ['**/*.ts'],
    extends: [eslintJs.configs.recommended, ...tseslint.configs.recommended]
  },
  {
    files: ['**/*.md'],
    plugins: { markdown: eslintMarkdown },
    language: 'markdown/gfm',
    extends: [eslintMarkdown.configs.recommended]
  },
  ...eslintYml.configs['flat/standard'],
  {
    files: ['**/*.{yml,yaml}'],
    rules: {
      'yml/flow-mapping-curly-spacing': ['off']
    }
  }
])
