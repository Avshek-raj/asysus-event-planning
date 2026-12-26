import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import WorkExplorer from '@/components/WorkExplorer';
import { getAllEvents } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Browse weddings, mandaps, stages, haldi and mehendi setups and corporate events we have planned in Kathmandu.',
};

export default async function WorkPage() {
  const events = await getAllEvents();
  const showingSamples = events.some((event) => event.isSample);

  return (
    <>
      <header className="container-x pb-10 pt-24 md:pt-28">
        <Reveal>
        <p className="kicker">Our work</p>
        <h1 className="heading-xl mt-3 max-w-3xl">Celebrations we have had the honour of planning.</h1>
        <p className="lede mt-6">Filter by the part of the event you want to see, then open any story for the full gallery.</p>
        {showingSamples && (
          <p className="mt-6 max-w-xl rounded-lg border border-bronze-700/30 bg-white p-4 text-sm text-ink/80">
            You are seeing sample events. Open <Link href="/studio" className="text-link">the website manager</Link> and add
            your first event to replace them.
          </p>
        )}
      </Reveal>
      </header>
      <WorkExplorer events={events} />
    </>
  );
}
