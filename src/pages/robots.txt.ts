import type { APIRoute } from "astro";
import { profile } from "@/data/profile";

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

Sitemap: ${profile.siteUrl}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
