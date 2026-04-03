import defineConfig from '@akisaira/eslint-config'

const dirName = new URL('.', import.meta.url).pathname

export default [...defineConfig({
  tsconfigPath: new URL('./tsconfig.json', import.meta.url).pathname,
  tsconfigRootDir: dirName
}), {
  ignores: ['dist/**/*']
}, {
  rules: {
    '@typescript-eslint/explicit-function-return-type': 'warn',
    '@typescript-eslint/unbound-method': 'warn'
  }
}]
