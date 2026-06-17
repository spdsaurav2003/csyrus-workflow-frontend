import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

// Extends Vitest's expect with matchers from @testing-library/jest-dom
expect.extend(matchers);

// Automatically clean up React DOM trees after each test run
afterEach(() => {
  cleanup();
});
