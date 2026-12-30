import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandWordmark } from './BrandMark';
import type { NavigationContent } from '../types/cms';

interface FooterProps {
  navigation: NavigationContent;
  copyrightNotice: string;
}

export const Footer: React.FC<FooterProps> = ({ navigation, copyrightNotice }) => {
  const { pathname } = useLocation();

  return (
    <footer className="border-t border-hairline bg-ivory">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-5 py-9 text-[13px] text-ink-muted md:flex-row md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center md:justify-start">
          <BrandWordmark
            heightClass="h-8"
            src={navigation.logoUrl}
            alt={navigation.logoAlt}
          />
          <span aria-hidden="true">·</span>
          <span>{copyrightNotice}</span>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]"
          aria-label="Footer navigation"
        >
          {navigation.footerLinks.map((link) => {
            const active =
              link.path === '/' ? pathname === '/' : pathname.startsWith(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors ${
                  active
                    ? 'font-semibold text-oxblood'
                    : 'text-ink-muted hover:text-oxblood'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
};
