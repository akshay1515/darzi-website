import React, { useCallback, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { DemoModal } from '../../components/DemoModal';
import { EditorialSplash } from '../../components/EditorialSplash';
import { SmoothScrollProvider } from '../../components/SmoothScroll';
import { useCms } from '../../context/CmsContext';

export interface WebsiteOutletContext {
  openDemoModal: (tierName?: string) => void;
  heroReady: boolean;
}

export const WebsiteShellPage: React.FC = () => {
  const { pathname } = useLocation();
  const { content, isContentLoading, contentError, reloadContent } = useCms();
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined);
  const [heroReady, setHeroReady] = useState(false);

  const handleSplashReveal = useCallback(() => {
    // Allow curtain lift frame to paint before firing hero mask-rise stagger
    window.requestAnimationFrame(() => {
      setHeroReady(true);
    });
  }, []);

  const openDemoModal = (tierName?: string) => {
    setSelectedTier(tierName);
    setDemoOpen(true);
  };

  if (isContentLoading && !content) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#300408] px-6 text-center text-ivory">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-ivory/25 border-t-ivory" />
      </div>
    );
  }

  if (contentError || !content) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center text-ink">
        <div className="max-w-md border border-hairline bg-paper p-8 shadow-sm">
          <h1 className="font-display text-[32px] font-semibold leading-tight text-ink">
            Unable to load content
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
            {contentError ?? 'Please try again in a moment.'}
          </p>
          <button
            type="button"
            onClick={() => void reloadContent()}
            className="mt-6 rounded-full bg-oxblood px-7 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-oxblood-deep"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <SmoothScrollProvider paused={demoOpen}>
      <div className="flex min-h-screen flex-col bg-ivory text-ink">
        <EditorialSplash
          siteName={content.settings.siteName}
          tagLine={content.settings.tagLine}
          onBeginReveal={handleSplashReveal}
        />
        <Navbar
          navigation={content.navigation}
          siteName={content.settings.siteName}
          onOpenDemo={() => openDemoModal()}
        />
        <main className="flex-1">
          <div key={pathname} className="page-enter">
            <Outlet context={{ openDemoModal, heroReady } satisfies WebsiteOutletContext} />
          </div>
        </main>
        <Footer
          navigation={content.navigation}
          copyrightNotice={content.settings.copyrightNotice}
        />
        <DemoModal
          open={demoOpen}
          onClose={() => setDemoOpen(false)}
          preselectedTier={selectedTier}
          labels={content.pageLabels.demoModal}
          sizeOptions={content.pageLabels.contact.sizeOptions}
          navigation={content.navigation}
        />
      </div>
    </SmoothScrollProvider>
  );
};
