import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    dir: './tests/component/',
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/app/layout.tsx'],
      reporter: ['text', 'json-summary', 'json'],
      reportOnFailure: true
    },
    css: true,
    globals: true,
    setupFiles: ['./tests/vite.setup.tsx', 'vitest-localstorage-mock']
  }
});
