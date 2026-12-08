import * as matchers from '@testing-library/jest-dom/matchers';
import '@testing-library/jest-dom/vitest';
import { expect, vi } from 'vitest';

expect.extend(matchers);

// Mock CSS imports to avoid jsdom CSS parsing issues
vi.mock('@/app/globals.css', () => ({}));

vi.mock('react-loader-spinner', () => ({
  TailSpin: () => <div role="status" aria-label="loading" />
}));
