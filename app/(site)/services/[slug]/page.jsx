import { getContent } from '@/lib/site';
import { notFound } from 'next/navigation';
import Intro from '@/components/intro';
import { ContactSection, Process } from '@/components/shared';
import Link from 'next/link';
export async function generateMetadata({ params }) { const { services } = await getContent(); const { slug } = await params; const s = services.find(s => s.slug === slug); return { title: s?.name || 'Service' }; }
export default async function Page({ params }) { const { services } = await getContent(); const { slug } = await params; const s = services.find(s => s.slug === slug); if (!s)
    notFound(); return <><Intro tag={s.group} title={s.name} copy={s.description}/><section className="shell section grid lg:grid-cols-2 gap-12 items-center"><div className="photo aspect-[5/4]" style={{ backgroundImage: `url('${s.image}'), url('/media/living.webp')` }}/><div><p className="eyebrow mb-4">Your brief, your space</p><h2>Make every detail work for you.</h2><p className="mt-5 text-neutral-600 leading-relaxed">Discuss your preferred materials, dimensions, storage needs, style and budget with our studio. We can help you explore the options and establish the right scope before committing to a design.</p><Link className="btn mt-7" href="/contact">Discuss this service ↗</Link><p className="text-xs mt-4 text-neutral-500">Illustrative design inspiration</p></div></section><Process /><ContactSection /></>; }
