import { getContent } from '@/lib/site';
import Intro from '@/components/intro';
import Gallery from '@/components/gallery';
import { ContactSection } from '@/components/shared';
export const metadata = { title: 'Design inspiration & projects' };
export default async function Page() { const { projects } = await getContent(); return <><Intro tag="Projects" title="Spaces to inspire." copy="A curated design inspiration gallery. Images are illustrative; verified completed-project photography will be added when available."/><section className="shell section"><Gallery projects={projects}/></section><ContactSection /></>; }
