import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  context.locals.middlewareTimestamp = Date.now();
  return next();
});