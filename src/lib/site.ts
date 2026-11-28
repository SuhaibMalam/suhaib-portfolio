// Absolute base URL for metadata (Open Graph, canonical, sitemap).
// Vercel sets VERCEL_PROJECT_PRODUCTION_URL (no protocol) on every deployment.
// ponytail: swap for the custom domain once one exists (Phase 11).
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
