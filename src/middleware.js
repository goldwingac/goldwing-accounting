// src/middleware.js
// Rewrites WordPress image URLs in every page's HTML to goldwingac.com, so they
// load over https through the Netlify proxy rule in netlify.toml.
import { defineMiddleware } from "astro:middleware";

const WP_UPLOADS =
  /https?:\/\/database\.goldwingac\.com\/wp-content\/uploads\//g;

// 🟡 UPDATED 1 of 2 - START: full address, because link previews and Google can't use short ones
const SITE_UPLOADS = "https://goldwingac.com/wp-content/uploads/";
// 🟡 UPDATED 1 of 2 - END

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();

  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html")) return response;

  const html = await response.text();
  // 🟡 UPDATED 2 of 2: uses SITE_UPLOADS instead of "/wp-content/uploads/"
  return new Response(html.replace(WP_UPLOADS, SITE_UPLOADS), {
    status: response.status,
    headers: response.headers,
  });
});
