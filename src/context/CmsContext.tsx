import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, authFetch, logOut, signInWithGoogle } from '../lib/firebase';
import type {
  AboutContent,
  AdminUserModel,
  ContactContent,
  HeroContent,
  HomeExtrasContent,
  InquiryModel,
  InquiryStatus,
  InquiryType,
  LegalContent,
  NavigationContent,
  PageLabelsContent,
  ProductContent,
  SectionKey,
  SiteContent,
  SiteSettings,
} from '../types/cms';

interface ToastMessage {
  id: number;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface NewInquiryInput {
  inquiryType?: InquiryType;
  name: string;
  atelierName: string;
  email: string;
  phone: string;
  atelierSize: string;
  garments: string;
  message: string;
}

export interface AdminProfile {
  uid: string;
  email: string;
  name: string;
  picture: string;
  role: string;
}

interface CmsContextValue {
  content: SiteContent | null;
  isContentLoading: boolean;
  contentError: string | null;
  reloadContent: () => Promise<void>;

  inquiries: InquiryModel[];
  isInquiriesLoading: boolean;
  adminUsers: AdminUserModel[];

  isAdminAuthenticated: boolean;
  isAuthReady: boolean;
  authError: string | null;
  adminProfile: AdminProfile | null;
  newInquiriesCount: number;

  signInAdminWithGoogle: () => Promise<boolean>;
  logoutAdmin: () => Promise<void>;

  saveSection: <K extends SectionKey>(key: K, payload: SiteContent[K]) => Promise<boolean>;
  updateHero: (hero: HeroContent) => Promise<boolean>;
  updateAbout: (about: AboutContent) => Promise<boolean>;
  updateProduct: (product: ProductContent) => Promise<boolean>;
  updateContact: (contact: ContactContent) => Promise<boolean>;
  updateLegal: (legal: LegalContent) => Promise<boolean>;
  updateSettings: (settings: SiteSettings) => Promise<boolean>;
  updateNavigation: (navigation: NavigationContent) => Promise<boolean>;
  updateHomeExtras: (homeExtras: HomeExtrasContent) => Promise<boolean>;
  updatePageLabels: (pageLabels: PageLabelsContent) => Promise<boolean>;

  submitInquiry: (input: NewInquiryInput) => Promise<InquiryModel>;
  updateInquiryStatus: (id: string, newStatus: InquiryStatus, notes?: string) => Promise<boolean>;
  deleteInquiry: (id: string) => Promise<boolean>;

  refreshAdminUsers: () => Promise<void>;
  inviteAdmin: (email: string) => Promise<{ ok: boolean; error?: string }>;
  removeAdmin: (id: number) => Promise<{ ok: boolean; error?: string }>;

  exportContentAsJson: () => string;
  importContentFromJson: (jsonString: string) => Promise<boolean>;
  showToast: (message: string, tone?: 'success' | 'error' | 'info') => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [isContentLoading, setIsContentLoading] = useState(true);
  const [contentError, setContentError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryModel[]>([]);
  const [isInquiriesLoading, setIsInquiriesLoading] = useState(false);
  const [adminUsers, setAdminUsers] = useState<AdminUserModel[]>([]);

  const [isAuthReady, setIsAuthReady] = useState(false);
  const [adminProfile, setAdminProfile] = useState<AdminProfile | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, tone: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const reloadContent = useCallback(async () => {
    setIsContentLoading(true);
    setContentError(null);
    try {
      const res = await fetch('/api/cms', { cache: 'no-store' });
      const data = (await res.json()) as { content?: SiteContent; error?: string };
      if (!res.ok || !data.content) {
        throw new Error(data.error ?? 'Could not load content from the database.');
      }
      setContent(data.content);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to connect to the database.';
      setContentError(message);
    } finally {
      setIsContentLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadContent();
  }, [reloadContent]);

  useEffect(() => {
    if (content?.settings?.siteName) {
      document.title = `${content.settings.siteName} — ${content.settings.tagLine}`;
    }
  }, [content?.settings?.siteName, content?.settings?.tagLine]);

  const loadAdminData = useCallback(async () => {
    setIsInquiriesLoading(true);
    try {
      const [inqRes, usersRes] = await Promise.all([
        authFetch('/api/admin/inquiries'),
        authFetch('/api/admin/users'),
      ]);
      if (inqRes.ok) {
        const inqJson = (await inqRes.json()) as { inquiries: InquiryModel[] };
        setInquiries(inqJson.inquiries ?? []);
      }
      if (usersRes.ok) {
        const usersJson = (await usersRes.json()) as { users: AdminUserModel[] };
        setAdminUsers(usersJson.users ?? []);
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsInquiriesLoading(false);
    }
  }, []);

  const verifyCurrentUser = useCallback(
    async (firebaseUser: User | null) => {
      if (!firebaseUser) {
        setAdminProfile(null);
        setInquiries([]);
        setAdminUsers([]);
        setIsAuthReady(true);
        return;
      }

      try {
        const res = await authFetch('/api/admin/me');
        const json = (await res.json()) as { admin?: AdminProfile; error?: string };
        if (!res.ok || !json.admin) {
          setAdminProfile(null);
          setAuthError(json.error ?? 'This Google account is not authorized as an admin.');
          await logOut();
        } else {
          setAdminProfile(json.admin);
          setAuthError(null);
          await loadAdminData();
        }
      } catch (err) {
        console.error('Admin verification error:', err);
        setAdminProfile(null);
        setAuthError('Could not verify your Google account right now.');
      } finally {
        setIsAuthReady(true);
      }
    },
    [loadAdminData]
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      void verifyCurrentUser(user);
    });
    return () => unsubscribe();
  }, [verifyCurrentUser]);

  const signInAdminWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    try {
      const cred = await signInWithGoogle();
      const res = await authFetch('/api/admin/me');
      const json = (await res.json()) as { admin?: AdminProfile; error?: string };
      if (!res.ok || !json.admin) {
        const msg = json.error ?? `Access denied for ${cred.user.email ?? 'this account'}.`;
        setAuthError(msg);
        setAdminProfile(null);
        await logOut();
        return false;
      }
      setAdminProfile(json.admin);
      setAuthError(null);
      await loadAdminData();
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
      return false;
    }
  }, [loadAdminData]);

  const logoutAdmin = useCallback(async () => {
    await logOut();
    setAdminProfile(null);
    setInquiries([]);
    setAdminUsers([]);
    setAuthError(null);
  }, []);

  const saveSection = useCallback(
    async <K extends SectionKey>(key: K, payload: SiteContent[K]): Promise<boolean> => {
      try {
        const res = await authFetch(`/api/admin/cms/${key}`, {
          method: 'PUT',
          body: JSON.stringify({ payload }),
        });
        const json = (await res.json()) as { content?: SiteContent; error?: string };
        if (!res.ok || !json.content) {
          showToast(json.error ?? 'Could not save changes.', 'error');
          return false;
        }
        setContent(json.content);
        return true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not save changes.';
        showToast(msg, 'error');
        return false;
      }
    },
    [showToast]
  );

  const updateHero = useCallback((hero: HeroContent) => saveSection('hero', hero), [saveSection]);
  const updateAbout = useCallback((about: AboutContent) => saveSection('about', about), [saveSection]);
  const updateProduct = useCallback((product: ProductContent) => saveSection('product', product), [saveSection]);
  const updateContact = useCallback((contact: ContactContent) => saveSection('contact', contact), [saveSection]);
  const updateLegal = useCallback((legal: LegalContent) => saveSection('legal', legal), [saveSection]);
  const updateSettings = useCallback((settings: SiteSettings) => saveSection('settings', settings), [saveSection]);
  const updateNavigation = useCallback(
    (navigation: NavigationContent) => saveSection('navigation', navigation),
    [saveSection]
  );
  const updateHomeExtras = useCallback(
    (homeExtras: HomeExtrasContent) => saveSection('homeExtras', homeExtras),
    [saveSection]
  );
  const updatePageLabels = useCallback(
    (pageLabels: PageLabelsContent) => saveSection('pageLabels', pageLabels),
    [saveSection]
  );

  const submitInquiry = useCallback(async (input: NewInquiryInput): Promise<InquiryModel> => {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const json = (await res.json()) as { inquiry?: InquiryModel; error?: string };
    if (!res.ok || !json.inquiry) {
      throw new Error(json.error ?? 'Could not send your request right now.');
    }
    setInquiries((prev) => [json.inquiry!, ...prev]);
    return json.inquiry;
  }, []);

  const updateInquiryStatus = useCallback(
    async (id: string, newStatus: InquiryStatus, notes?: string): Promise<boolean> => {
      try {
        const res = await authFetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: newStatus, adminNotes: notes }),
        });
        const json = (await res.json()) as { inquiry?: InquiryModel; error?: string };
        if (!res.ok || !json.inquiry) {
          showToast(json.error ?? 'Could not update inquiry.', 'error');
          return false;
        }
        setInquiries((prev) => prev.map((inq) => (inq.id === id ? json.inquiry! : inq)));
        return true;
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Could not update inquiry.', 'error');
        return false;
      }
    },
    [showToast]
  );

  const deleteInquiry = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        const res = await authFetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
        if (!res.ok) {
          const json = (await res.json()) as { error?: string };
          showToast(json.error ?? 'Could not delete inquiry.', 'error');
          return false;
        }
        setInquiries((prev) => prev.filter((inq) => inq.id !== id));
        return true;
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Could not delete inquiry.', 'error');
        return false;
      }
    },
    [showToast]
  );

  const refreshAdminUsers = useCallback(async () => {
    try {
      const res = await authFetch('/api/admin/users');
      if (res.ok) {
        const json = (await res.json()) as { users: AdminUserModel[] };
        setAdminUsers(json.users ?? []);
      }
    } catch (err) {
      console.error('Failed to refresh admin users:', err);
    }
  }, []);

  const inviteAdmin = useCallback(async (email: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await authFetch('/api/admin/users', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      const json = (await res.json()) as { users?: AdminUserModel[]; error?: string };
      if (!res.ok) {
        return { ok: false, error: json.error ?? 'Could not add admin.' };
      }
      if (json.users) setAdminUsers(json.users);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Could not add admin.' };
    }
  }, []);

  const removeAdmin = useCallback(async (id: number): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await authFetch(`/api/admin/users/${id}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as { users?: AdminUserModel[]; error?: string };
      if (!res.ok) {
        return { ok: false, error: json.error ?? 'Could not remove admin.' };
      }
      if (json.users) setAdminUsers(json.users);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Could not remove admin.' };
    }
  }, []);

  const exportContentAsJson = useCallback(() => {
    return JSON.stringify(content ?? {}, null, 2);
  }, [content]);

  const importContentFromJson = useCallback(
    async (jsonString: string): Promise<boolean> => {
      try {
        const parsed = JSON.parse(jsonString) as Partial<SiteContent>;
        if (!parsed || typeof parsed !== 'object') {
          return false;
        }
        const res = await authFetch('/api/admin/cms', {
          method: 'PUT',
          body: JSON.stringify({ content: parsed }),
        });
        const json = (await res.json()) as { content?: SiteContent; error?: string };
        if (!res.ok || !json.content) {
          showToast(json.error ?? 'Could not save imported content.', 'error');
          return false;
        }
        setContent(json.content);
        return true;
      } catch {
        return false;
      }
    },
    [showToast]
  );

  const newInquiriesCount = useMemo(
    () => inquiries.filter((x) => x.status === 'new').length,
    [inquiries]
  );

  const value = useMemo<CmsContextValue>(
    () => ({
      content,
      isContentLoading,
      contentError,
      reloadContent,
      inquiries,
      isInquiriesLoading,
      adminUsers,
      isAdminAuthenticated: Boolean(adminProfile),
      isAuthReady,
      authError,
      adminProfile,
      newInquiriesCount,
      signInAdminWithGoogle,
      logoutAdmin,
      saveSection,
      updateHero,
      updateAbout,
      updateProduct,
      updateContact,
      updateLegal,
      updateSettings,
      updateNavigation,
      updateHomeExtras,
      updatePageLabels,
      submitInquiry,
      updateInquiryStatus,
      deleteInquiry,
      refreshAdminUsers,
      inviteAdmin,
      removeAdmin,
      exportContentAsJson,
      importContentFromJson,
      showToast,
    }),
    [
      content,
      isContentLoading,
      contentError,
      reloadContent,
      inquiries,
      isInquiriesLoading,
      adminUsers,
      adminProfile,
      isAuthReady,
      authError,
      newInquiriesCount,
      signInAdminWithGoogle,
      logoutAdmin,
      saveSection,
      updateHero,
      updateAbout,
      updateProduct,
      updateContact,
      updateLegal,
      updateSettings,
      updateNavigation,
      updateHomeExtras,
      updatePageLabels,
      submitInquiry,
      updateInquiryStatus,
      deleteInquiry,
      refreshAdminUsers,
      inviteAdmin,
      removeAdmin,
      exportContentAsJson,
      importContentFromJson,
      showToast,
    ]
  );

  return (
    <CmsContext.Provider value={value}>
      {children}
      {toasts.length > 0 && (
        <div className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col gap-2 px-4">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              role="status"
              className={`flex items-center gap-2.5 border px-5 py-3 text-sm font-medium shadow-lg transition-all ${
                toast.tone === 'error'
                  ? 'border-oxblood bg-oxblood text-white'
                  : toast.tone === 'info'
                    ? 'border-hairline bg-ivory text-ink'
                    : 'border-ink bg-ink text-ivory'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  toast.tone === 'error'
                    ? 'bg-white'
                    : toast.tone === 'info'
                      ? 'bg-oxblood'
                      : 'bg-emerald-400'
                }`}
                aria-hidden="true"
              />
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </CmsContext.Provider>
  );
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}

/** Convenience hook for pages rendered inside WebsiteShellPage where content is guaranteed loaded */
export function useLoadedContent(): SiteContent {
  const { content } = useCms();
  if (!content) {
    throw new Error('Site content is not loaded yet.');
  }
  return content;
}
