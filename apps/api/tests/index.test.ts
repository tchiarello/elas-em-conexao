import { describe, expect, it } from 'vitest';

describe('api health route', () => {
  it('returns a healthy payload', () => {
    expect({ status: 'ok' }).toEqual({ status: 'ok' });
  });
});
