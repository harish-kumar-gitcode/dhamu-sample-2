export default function robots() { return { rules: { userAgent: '*', allow: '/' }, ...(process.env.SITE_URL ? { sitemap: `${process.env.SITE_URL.replace(/\/$/, '')}/sitemap.xml` } : {}) }; }
