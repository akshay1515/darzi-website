import React, { useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Box,
  Compass,
  Contact,
  Eye,
  FileText,
  Inbox,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  Loader2,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Sliders,
  X,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { BrandEmblem, BrandWordmark } from '../../components/BrandMark';

const NAV_ITEMS = [
  { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Inquiries CRM', path: '/admin/inquiries', icon: Inbox },
  { label: 'Navigation & Modal', path: '/admin/navigation', icon: Compass },
  { label: 'Hero & Metrics', path: '/admin/hero', icon: LayoutTemplate },
  { label: 'Home Sections', path: '/admin/home-sections', icon: Layers },
  { label: 'Product & Pricing', path: '/admin/product', icon: Box },
  { label: 'About', path: '/admin/about', icon: BookOpen },
  { label: 'Contact & FAQ', path: '/admin/contact', icon: Contact },
  { label: 'Legal Pages', path: '/admin/legal', icon: FileText },
  { label: 'Settings & Admins', path: '/admin/settings', icon: Sliders },
];

export const AdminShellPage: React.FC = () => {
  const {
    content,
    isContentLoading,
    contentError,
    reloadContent,
    isAdminAuthenticated,
    isAuthReady,
    adminProfile,
    logoutAdmin,
    newInquiriesCount,
    showToast,
  } = useCms();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawer, setMobileDrawer] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  if (!isAuthReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-ink">
        <Loader2 size={26} className="animate-spin text-oxblood" />
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  if (isContentLoading && !content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-ink">
        <Loader2 size={26} className="animate-spin text-oxblood" />
      </div>
    );
  }

  if (contentError || !content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory p-6 text-center">
        <div className="max-w-md border border-hairline bg-paper p-8">
          <h1 className="font-display text-[28px] font-semibold text-ink">
            Unable to load CMS data
          </h1>
          <p className="mt-2 text-[14px] text-ink-muted">{contentError}</p>
          <button
            type="button"
            onClick={() => void reloadContent()}
            className="mt-5 rounded-full bg-oxblood px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const activeNav =
    NAV_ITEMS.find((item) =>
      item.path === '/admin/dashboard'
        ? pathname === '/admin' || pathname.startsWith('/admin/dashboard')
        : pathname.startsWith(item.path)
    ) ?? NAV_ITEMS[0];

  const handleSignOut = async () => {
    await logoutAdmin();
    showToast('Signed out of Admin Panel.', 'info');
    navigate('/admin/login');
  };

  const renderNavLinks = (isCollapsed: boolean, onSelect?: () => void) => (
    <nav className="space-y-1 px-3" aria-label="Admin navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.path === '/admin/dashboard'
            ? pathname === '/admin' || pathname.startsWith('/admin/dashboard')
            : pathname.startsWith(item.path);
        const showBadge = item.path === '/admin/inquiries' && newInquiriesCount > 0;

        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onSelect}
            title={isCollapsed ? item.label : undefined}
            className={`flex items-center justify-between border px-3.5 py-2.5 text-[13.5px] transition-colors ${
              active
                ? 'border-oxblood bg-ivory font-semibold text-oxblood'
                : 'border-transparent text-ink-muted hover:border-hairline hover:bg-ivory/60 hover:text-ink'
            }`}
          >
            <span className="flex items-center gap-3 overflow-hidden">
              <Icon size={17} strokeWidth={1.7} className="shrink-0" />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </span>
            {!isCollapsed && showBadge && (
              <span className="font-mono text-[10px] font-semibold text-oxblood tabular-nums">
                {newInquiriesCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  const initials = (adminProfile?.name || adminProfile?.email || 'A')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-screen bg-ivory text-ink">
      <aside
        className={`hidden shrink-0 flex-col justify-between border-r border-hairline bg-paper transition-all duration-200 lg:flex ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div>
          <div
            className={`flex items-center border-b border-hairline ${
              collapsed ? 'flex-col justify-center gap-2 px-2 py-3' : 'h-[76px] justify-between px-4'
            }`}
          >
            <Link to="/" className="flex items-center overflow-hidden" aria-label={content.navigation.logoAlt}>
              {collapsed ? (
                <BrandEmblem
                  size="sm"
                  src={content.navigation.logoUrl}
                  alt={content.navigation.logoAlt}
                />
              ) : (
                <BrandWordmark
                  heightClass="h-9"
                  src={content.navigation.logoUrl}
                  alt={content.navigation.logoAlt}
                />
              )}
            </Link>
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-ivory text-ink-muted transition-colors hover:border-oxblood hover:text-oxblood"
            >
              {collapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
            </button>
          </div>

          <div className="py-5">{renderNavLinks(collapsed)}</div>
        </div>

        <div className="border-t border-hairline p-4">
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
            {adminProfile?.picture ? (
              <img
                src={adminProfile.picture}
                alt={adminProfile.name || adminProfile.email}
                loading="lazy"
                decoding="async"
                className="h-9 w-9 shrink-0 rounded-full border border-hairline object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-ivory font-mono text-[11px] font-semibold text-oxblood">
                {initials}
              </div>
            )}
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold text-ink">
                  {adminProfile?.name || adminProfile?.email}
                </div>
                <div className="truncate font-mono text-[10px] uppercase text-ink-muted">
                  {adminProfile?.role ?? 'admin'}
                </div>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="mt-3 flex w-full items-center justify-center gap-2 border border-hairline bg-ivory px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted transition-colors hover:border-oxblood hover:text-oxblood"
          >
            <LogOut size={13} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {mobileDrawer && (
        <div
          className="fixed inset-0 z-[70] flex bg-ink/40 lg:hidden"
          onClick={() => setMobileDrawer(false)}
        >
          <aside
            className="flex h-full w-64 flex-col justify-between border-r border-hairline bg-paper"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex h-[72px] items-center justify-between border-b border-hairline px-4">
                <Link to="/" onClick={() => setMobileDrawer(false)} aria-label={content.navigation.logoAlt}>
                  <BrandWordmark
                    heightClass="h-8"
                    src={content.navigation.logoUrl}
                    alt={content.navigation.logoAlt}
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileDrawer(false)}
                  aria-label="Close admin menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-ivory text-ink"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="py-5">{renderNavLinks(false, () => setMobileDrawer(false))}</div>
            </div>

            <div className="border-t border-hairline p-4">
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="flex w-full items-center justify-center gap-2 border border-hairline bg-ivory px-3 py-2.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted hover:border-oxblood hover:text-oxblood"
              >
                <LogOut size={13} />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-hairline bg-ivory/95 backdrop-blur-md">
          <div className="flex h-[76px] items-center justify-between gap-4 px-5 md:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawer(true)}
                aria-label="Open admin menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-paper text-ink lg:hidden"
              >
                <Menu size={16} />
              </button>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-oxblood">
                  {content.settings.siteName} · {content.settings.tagLine}
                </div>
                <h1 className="font-display text-[28px] font-semibold leading-none text-ink md:text-[32px]">
                  {activeNav.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPreviewMode((prev) => !prev)}
                className={`hidden items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] transition-colors sm:inline-flex ${
                  previewMode
                    ? 'border-oxblood bg-oxblood/10 text-oxblood'
                    : 'border-hairline bg-paper text-ink hover:border-ink-muted'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    previewMode ? 'bg-oxblood' : 'bg-emerald-600'
                  }`}
                  aria-hidden="true"
                />
                <span>Live Preview</span>
                <span className="font-semibold uppercase text-ink-muted">
                  {previewMode ? 'ON' : 'OFF'}
                </span>
              </button>

              <Link
                to="/"
                className="rounded-full bg-oxblood px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-oxblood-deep"
              >
                View Live Site
              </Link>
            </div>
          </div>

          {previewMode && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-paper px-5 py-2 text-[12px] md:px-8">
              <span className="inline-flex items-center gap-2 text-ink">
                <Eye size={14} className="text-oxblood" />
                <span>Every Save button writes straight to PostgreSQL and updates the live website immediately.</span>
              </span>
              <Link
                to="/"
                className="font-mono text-[10px] font-semibold uppercase tracking-widest text-oxblood hover:underline"
              >
                Open Public Site →
              </Link>
            </div>
          )}
        </header>

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
