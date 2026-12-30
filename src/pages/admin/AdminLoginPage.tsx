import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2, Lock } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { BrandWordmark } from '../../components/BrandMark';

export const AdminLoginPage: React.FC = () => {
  const {
    content,
    isAdminAuthenticated,
    isAuthReady,
    authError,
    signInAdminWithGoogle,
    showToast,
  } = useCms();
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (isAuthReady && isAdminAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthReady, isAdminAuthenticated, navigate]);

  const handleGoogleLogin = async () => {
    setSigningIn(true);
    try {
      const ok = await signInAdminWithGoogle();
      if (ok) {
        showToast('Signed in to Darzi Admin Portal.', 'success');
        navigate('/admin/dashboard', { replace: true });
      }
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <header className="border-b border-hairline bg-ivory">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-8">
          <div className="flex items-center">
            <Link to="/" aria-label={content?.navigation.logoAlt ?? 'Home'}>
              <BrandWordmark
                heightClass="h-9 sm:h-10"
                src={content?.navigation.logoUrl}
                alt={content?.navigation.logoAlt}
              />
            </Link>
          </div>
          <div className="flex items-center justify-end gap-4">
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted sm:inline">
              Admin Vault
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-paper px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-oxblood hover:text-oxblood"
            >
              <span>Public Site</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      <div className="tape-ruler" role="separator" aria-hidden="true" />

      <main className="flex flex-1 flex-col items-center justify-center bg-paper px-5 py-12">
        <div className="w-full max-w-[440px] border border-hairline bg-ivory p-8 md:p-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-oxblood">
              <span className="h-1.5 w-1.5 rounded-full bg-oxblood" aria-hidden="true" />
              <span>Private Administrator Access</span>
            </div>

            <h1 className="mt-4 font-display text-[38px] font-semibold leading-tight text-ink">
              {content?.settings.siteName ?? 'Darzi'}{' '}
              <span className="italic font-medium text-oxblood">Admin Panel</span>
            </h1>

            <p className="mx-auto mt-2 max-w-xs text-[13.5px] leading-relaxed text-ink-muted">
              Sign in with your authorized Google account to edit every page, image, price, and
              inquiry live in the database.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {authError && (
              <div
                role="alert"
                className="border border-oxblood/40 bg-oxblood/5 px-4 py-3 text-[13px] font-medium text-oxblood"
              >
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={!isAuthReady || signingIn}
              onClick={() => void handleGoogleLogin()}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-oxblood px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-oxblood-deep disabled:opacity-60"
            >
              {signingIn || !isAuthReady ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
              )}
              <span>{signingIn ? 'Verifying account...' : 'Sign in with Google'}</span>
            </button>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[10px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Lock size={12} className="text-oxblood" />
              <span>Authorized Admins Only</span>
            </span>
            <span>Google Sign-In</span>
          </div>
        </div>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-oxblood"
        >
          <ArrowLeft size={13} />
          <span>Return to Public Website</span>
        </Link>
      </main>

      <footer className="border-t border-hairline bg-ivory">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 py-6 text-[12.5px] text-ink-muted sm:flex-row md:px-8">
          <span>{content?.settings.copyrightNotice ?? ''}</span>
          <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em]">
            <Link to="/privacy" className="hover:text-oxblood">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-oxblood">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
