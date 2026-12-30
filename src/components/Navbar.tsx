import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandWordmark } from './BrandMark';
import { useScrollProgress } from './EditorialMotion';
import type { NavigationContent } from '../types/cms';

interface NavbarProps {
  navigation: NavigationContent;
  siteName: string;
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ navigation, siteName, onOpenDemo }) => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  const homeLabel =
    navigation.footerLinks.find((l) => l.path === '/')?.label ?? siteName;

  return (
    <header
      className={`sticky top-0 z-50 border-b border-hairline bg-ivory/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(27,25,23,0.06)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-8 lg:grid lg:grid-cols-3">
        {/* Left: Full Logo on mobile/tablet, Primary Nav Links on desktop */}
        <div className="flex items-center gap-7">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex shrink-0 items-center lg:hidden"
            aria-label={navigation.logoAlt}
          >
            <BrandWordmark
              heightClass="h-9 sm:h-10"
              src={navigation.logoUrl}
              alt={navigation.logoAlt}
            />
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary navigation"
          >
            {navigation.headerLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive(item.path)
                    ? 'font-semibold text-oxblood'
                    : 'text-ink-muted hover:text-oxblood'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Full Logo on Desktop */}
        <div className="hidden justify-center lg:flex">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label={navigation.logoAlt}
            className="inline-flex items-center justify-center"
          >
            <BrandWordmark
              heightClass="h-11"
              src={navigation.logoUrl}
              alt={navigation.logoAlt}
            />
          </Link>
        </div>

        {/* Right: Admin Link + Book Demo CTA / Mobile Menu */}
        <div className="flex items-center justify-end gap-5">
          <Link
            to="/admin/login"
            className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-oxblood md:inline-flex"
          >
            {navigation.adminLinkLabel}
          </Link>

          <button
            type="button"
            onClick={onOpenDemo}
            className="btn-arrow-slide hidden items-center gap-2 rounded-full border border-hairline bg-paper px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-oxblood hover:bg-oxblood hover:text-white sm:inline-flex"
          >
            <span>{navigation.bookDemoCta}</span>
            <ArrowRight size={13} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper text-ink transition-colors hover:border-oxblood hover:text-oxblood lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-ivory px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-hairline" aria-label="Mobile navigation">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`py-3.5 font-display text-[22px] ${
                isActive('/') ? 'font-semibold italic text-oxblood' : 'text-ink'
              }`}
            >
              {homeLabel}
            </Link>
            {navigation.headerLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`py-3.5 font-display text-[22px] ${
                  isActive(item.path) ? 'font-semibold italic text-oxblood' : 'text-ink'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {navigation.mobileExtraLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`py-3.5 font-mono text-[12px] uppercase tracking-[0.14em] ${
                  isActive(item.path) ? 'font-semibold text-oxblood' : 'text-ink-muted'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-muted"
            >
              {navigation.adminLinkLabel}
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDemo();
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-oxblood px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
          >
            <span>{navigation.mobileBookDemoCta}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Hairline oxblood scroll progress bar */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-oxblood/85 transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
};
