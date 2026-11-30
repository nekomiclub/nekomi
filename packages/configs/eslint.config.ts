import { defineConfig, globalIgnores } from 'eslint/config';

import config from './nextjs-eslint.mjs';



export default defineConfig(globalIgnores([
  '**/node_modules', '**/dist', '**/build', '**/.next', '**/@generated.*'
]), {
  extends: [config],
  rules: {

  }
});