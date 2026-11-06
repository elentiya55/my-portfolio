import { ViewTransition } from 'react';
import Footer from '@/components/Footer';

// Templates re-mount on every navigation, so the page (and footer) fades out,
// then the next page fades up into place. Animations live in globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        {children}
        <Footer />
      </div>
    </ViewTransition>
  );
}
