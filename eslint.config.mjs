import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  // Next.js 推奨設定 + TypeScript
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  // Prettier と競合する ESLint ルールを無効化
  ...compat.extends('prettier'),
]

export default eslintConfig
