import { Hono } from 'hono';
import { healthCheckResponse, createApiError } from '@elas-em-conexao/shared';

const app = new Hono();

app.get('/', (c) => {
  return c.json(healthCheckResponse('api'));
});

app.get('/health', (c) => {
  return c.json(healthCheckResponse('api'));
});

app.get('/api/health', (c) => {
  return c.json(healthCheckResponse('api'));
});

app.onError((err, c) => {
  console.error(err);
  return c.json(createApiError('Internal Server Error', 500), 500);
});

export default app;
