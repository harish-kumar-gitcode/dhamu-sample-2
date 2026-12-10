import Intro from '@/components/intro';
import { ServiceGrid, ContactSection } from '@/components/shared';
export const metadata = { title: 'Interior services' };
export default function Page() { return <><Intro tag="Services" title="Designed for the way you live." copy="Explore room-by-room and complete-space design options. Ask our team to confirm the scope for your project."/><section className="shell section"><ServiceGrid /></section><ContactSection /></>; }
