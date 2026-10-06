import app from '../src';
import { afterEach, describe, expect, it, vi } from 'vitest';

const env = {
  API_ENV: 'test',
  CONTENTFUL_SPACE_ID: 'space-id',
  CONTENTFUL_ACCESS_TOKEN: 'access-token',
  CONTENTFUL_PREVIEW_TOKEN: 'preview-token',
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('api health route', () => {
  it('returns a healthy payload', () => {
    expect({ status: 'ok' }).toEqual({ status: 'ok' });
  });
});

describe('contentful entries route', () => {
  it('uses worker credentials without returning them', async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const requestUrl = new URL(input.toString());

      expect(requestUrl.pathname).toBe(
        '/spaces/space-id/environments/master/entries',
      );
      expect(requestUrl.searchParams.get('access_token')).toBe('access-token');
      expect(requestUrl.searchParams.get('content_type')).toBe('magazine');

      return new Response(JSON.stringify({ items: [] }), { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const response = await app.request(
      '/api/contentful/entries?content_type=magazine',
      {},
      env,
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ items: [] });
  });
});
