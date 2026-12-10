import { getContent } from '@/lib/site';
import Intro from '@/components/intro';
import { ContactSection } from '@/components/shared';
export const metadata = { title: 'Contact & interior estimate' };
export default async function Page() { const { business } = await getContent(); return <><Intro tag="Contact" title="Let's talk about your home."/><ContactSection /><section className="shell section"><h2 className="mb-8">Find our studio.</h2><iframe title="Dhamu Interiors studio location" src="https://maps.google.com/maps?q=12.8700424,77.7507824&z=16&output=embed" loading="lazy" className="w-full h-[420px] border-0" referrerPolicy="no-referrer-when-downgrade"/><a href={business.maps} target="_blank" rel="noreferrer" className="btn btn-outline mt-5">Open directions ↗</a></section></>; }
