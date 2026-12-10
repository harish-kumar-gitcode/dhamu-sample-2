import { getContent } from '@/lib/site';
import { slug } from '@/lib/data';
export default async function sitemap() { const { services, projects, areas } = await getContent(); const base = process.env.SITE_URL?.replace(/\/$/, ''); if (!base)
    return []; return ['', '/services', '/projects', '/areas', '/about', '/contact', '/privacy', ...services.map(s => `/services/${s.slug}`), ...projects.map(p => `/projects/${p.slug}`), ...areas.map(a => `/areas/${slug(a)}`)].map(path => ({ url: base + path })); }
