import { getContent } from '@/lib/site';
import Header from '@/components/header';
import { Footer } from '@/components/shared';
export const dynamic = "force-dynamic";
export default async function Layout({ children }) { const c = await getContent(); return <><Header c={c}/>{children}<Footer /></>; }
