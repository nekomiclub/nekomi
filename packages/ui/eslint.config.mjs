import { defineConfig, globalIgnores } from 'eslint/config';

import config from '@nekomi/configs/nextjs-eslint';



export default defineConfig(globalIgnores([
  '**/node_modules', '**/dist', '**/build', '**/.next', '**/@generated.*'
]), {
  extends: [config],
  rules: {}
});