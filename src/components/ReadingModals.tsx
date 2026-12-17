import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_POLICIES } from '../data/catalog';
import { JournalArticle, LegalPolicyKey } from '../types/jewellery';
import { ResilientImage } from './JewelleryVisuals';

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2C221E]/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-label={article.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F8F5EF] rounded-2xl border border-[#2C221E]/15 shadow-2xl overflow-hidden"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE2D6]">
          <ResilientImage
            src={article.imageUrl}
            alt={article.title}
            priority
            className="w-full h-full object-cover object-center"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#F8F5EF]/95 text-[#2C221E] flex items-center justify-center hover:bg-[#FFFFFF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#382B25]/75">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h2 className="mt-2 font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
            {article.title}
          </h2>
          <div className="mt-5 space-y-4 text-sm sm:text-base text-[#382B25] leading-relaxed">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

interface PolicyModalProps {
  policyKey: LegalPolicyKey | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyKey, onClose }) => {
  useEffect(() => {
    if (!policyKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policyKey, onClose]);

  if (!policyKey) return null;
  const policy = LEGAL_POLICIES[policyKey];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2C221E]/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={policy.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-[#F8F5EF] rounded-2xl border border-[#2C221E]/15 shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#2C221E]/12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/70">
              {policy.updatedNote}
            </p>
            <h2 className="mt-1 font-serif-luxury text-3xl font-medium text-[#2C221E]">
              {policy.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy"
            className="w-9 h-9 rounded-full bg-[#EAE2D6] flex items-center justify-center text-[#2C221E] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-sm text-[#382B25] leading-relaxed">
          {policy.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
