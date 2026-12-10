import Intro from '@/components/intro';
import { AreaLinks, ContactSection } from '@/components/shared';
export const metadata = { title: 'Areas near our studio' };
export default function Page() { return <><Intro tag="Areas" title="Your local design conversation." copy="Our studio is in Dommasandra, Bengaluru. Explore nearby areas and enquire about site availability."/><section className="shell section"><AreaLinks /></section><ContactSection /></>; }
