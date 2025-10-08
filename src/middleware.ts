import { defineMiddleware, sequence } from 'astro:middleware';

const middleware1 = defineMiddleware((context, next) => {
  context.locals.middlewareTimestamp1 = Date.now();
  return next();
});

const middleware2 = defineMiddleware((context, next) => {
  context.locals.middlewareTimestamp2 = Date.now();
  return next();
});

export const onRequest = sequence(middleware1, middleware2);
