import { defineConfig } from 'oxfmt';
import ultracite from 'ultracite/oxfmt';

export default defineConfig({
  extends: [ultracite],
  singleQuote: true,
  ignorePatterns: ['*.md'],
  // Pinned so a developer's own .editorconfig cannot indent files differently from CI.
  tabWidth: 2,
  useTabs: false,
  sortImports: {
    ignoreCase: true,
    newlinesBetween: false,
    order: 'asc',
  },
  insertFinalNewline: true,
  sortPackageJson: false,
  sortTailwindcss: {
    stylesheet: 'src/styles/global.css',
  },
});
