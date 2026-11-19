import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { healthCheckResponse, createApiError } from '@elas-em-conexao/shared';
import type { Env } from './types';

const app = new Hono<{ Bindings: Env }>();

app.use('/api/*', cors());

app.get('/', (c) => {
  return c.json(healthCheckResponse('api'));
});

app.get('/health', (c) => {
  return c.json(healthCheckResponse('api'));
});

app.get('/api/health', (c) => {
  return c.json(healthCheckResponse('api'));
});

app.get('/api/contentful/entries', async (c) => {
  const contentType = c.req.query('content_type');

  if (!contentType) {
    return c.json(createApiError('The content_type query parameter is required', 400), 400);
  }

  const url = new URL(
    `https://cdn.contentful.com/spaces/${c.env.CONTENTFUL_SPACE_ID}/environments/master/entries`,
  );
  url.searchParams.set('access_token', c.env.CONTENTFUL_ACCESS_TOKEN);
  url.searchParams.set('content_type', contentType);

  const response = await fetch(url);

  if (!response.ok) {
    return c.json(createApiError('Unable to fetch Contentful entries', 502), 502);
  }

  return c.json(await response.json());
});

// Download endpoint reserved for a future frontend integration.
// app.get('/api/contentful/assets/:assetId/download', async (c) => {
//   const assetId = c.req.param('assetId');
//
//   const assetUrl = new URL(
//     `https://cdn.contentful.com/spaces/${c.env.CONTENTFUL_SPACE_ID}/environments/master/assets/${assetId}`,
//   );
//   assetUrl.searchParams.set('access_token', c.env.CONTENTFUL_ACCESS_TOKEN);
//
//   const assetResponse = await fetch(assetUrl);
//
//   if (!assetResponse.ok) {
//     return c.json(createApiError('Unable to fetch Contentful asset', 502), 502);
//   }
//
//   const asset = (await assetResponse.json()) as {
//     fields?: {
//       title?: string;
//       file?: {
//         url?: string;
//         fileName?: string;
//         contentType?: string;
//       };
//     };
//   };
//   const fileUrl = asset.fields?.file?.url;
//
//   if (!fileUrl) {
//     return c.json(createApiError('Contentful asset has no file', 404), 404);
//   }
//
//   const fileResponse = await fetch(
//     fileUrl.startsWith('//') ? `https:${fileUrl}` : fileUrl,
//   );
//
//   if (!fileResponse.ok) {
//     return c.json(createApiError('Unable to download Contentful asset', 502), 502);
//   }
//
//   const filename = (asset.fields.file.fileName ?? asset.fields.title ?? assetId)
//     .replace(/[^a-zA-Z0-9._-]/g, '_');
//   const contentType =
//     asset.fields.file.contentType ??
//     fileResponse.headers.get('content-type') ??
//     'application/octet-stream';

//   return c.body(await fileResponse.arrayBuffer(), 200, {
//     'Content-Type': contentType,
//     'Content-Disposition': `attachment; filename="${filename}"`,
//     'Cache-Control': 'private, max-age=3600',
//   });
// });

app.onError((err, c) => {
  console.error(err);
  return c.json(createApiError('Internal Server Error', 500), 500);
});

export default app;
