import { Hono } from 'hono';
import { subscribeToNewsletter } from '../services/newsletter';
import type { Env } from '../types';

const newsletter = new Hono<{ Bindings: Env }>();

newsletter.post('/subscribe', async (c) => {
  const formData = c.req.valid('json');

  const body = await c.req.json<{
    email?: string;
    firstName?: string;
    lastName?: string;
  }>();

  if (!body.email) {
    return c.json(
      {
        error: 'Email is required',
      },
      400,
    );
  }

  const contact = await subscribeToNewsletter(c.env, {
    email: body.email,
    firstName: body.firstName,
    lastName: body.lastName,
  });

  return c.json({
    success: true,
    contact,
  });
});

export default newsletter;
