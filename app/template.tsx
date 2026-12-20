import PageTransition from '@/components/motion/PageTransition';

// A template re-mounts on every navigation, which is what triggers the page transition.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
