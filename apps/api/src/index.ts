import { Hono } from 'hono';
import type { Env } from './types';
import { HTTPException } from 'hono/http-exception';
import { healthCheckResponse } from '@elas-em-conexao/shared';
import newsletter from './routes/newsletter';

const baseApp = new Hono<{ Bindings: Env }>().onError((err, c) => {
  console.error('Route error:', err);

  if (err instanceof HTTPException) return err.getResponse();

  return c.json({ error: 'Internal Server Error', status: 500 }, 500);
});

const app = baseApp
  .get('/', (c) => {
    return c.json(healthCheckResponse('api'));
  })
  .get('/health', (c) => {
    return c.json(healthCheckResponse('api'));
  })
  .get('/api/health', (c) => {
    return c.json(healthCheckResponse('api'));
  })
  .route('/newsletter', newsletter);

export default app;
