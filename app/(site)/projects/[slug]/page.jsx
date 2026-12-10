import { getContent } from '@/lib/site';
import { notFound } from 'next/navigation';
import Intro from '@/components/intro';
import { ContactSection } from '@/components/shared';
import Link from 'next/link';
export async function generateMetadata({ params }) { const { projects } = await getContent(); const { slug } = await params; return { title: projects.find(p => p.slug === slug)?.name || 'Inspiration' }; }
export default async function Page({ params }) { const { projects } = await getContent(); const { slug } = await params; const p = projects.find(p => p.slug === slug); if (!p)
    notFound(); return <><Intro tag={`${p.type} / inspiration`} title={p.name} copy={p.detail}/><section className="shell section"><div className="photo aspect-[16/9]" style={{ backgroundImage: `url('${p.image}'), url('/media/living.webp')` }}/><p className="mt-4 text-sm text-neutral-500">Illustrative concept photography, not a completed Dhamu project.</p><Link href="/projects" className="btn btn-outline mt-8">Back to gallery</Link></section><ContactSection /></>; }
