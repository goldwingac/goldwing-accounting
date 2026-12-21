// src/middleware.js
// Rewrites WordPress image URLs in every page's HTML to relative paths, so they
// load over https through the Netlify proxy rule in netlify.toml.
import { defineMiddleware } from 'astro:middleware';

const WP_UPLOADS = /https?:\/\/database\.goldwingac\.com\/wp-content\/uploads\//g;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();

  const type = response.headers.get('content-type') || '';
  if (!type.includes('text/html')) return response;

  const html = await response.text();
  return new Response(html.replace(WP_UPLOADS, '/wp-content/uploads/'), {
    status: response.status,
    headers: response.headers,
  });
});
