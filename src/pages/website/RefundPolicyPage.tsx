import React from 'react';
import { useLoadedContent } from '../../context/CmsContext';
import { PolicyDocumentPage } from './PolicyDocumentPage';

export const RefundPolicyPage: React.FC = () => {
  const content = useLoadedContent();
  const doc = content.legal.refundPolicy;

  if (!doc) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-24 text-center text-ink-muted">
        Cancellation &amp; Refund Policy is not published yet.
      </div>
    );
  }

  return (
    <PolicyDocumentPage
      document={doc}
      compliance={content.legal.compliance}
      eyebrow="Cancellation & Refunds"
      titleHighlightWord="Refund"
    />
  );
};
