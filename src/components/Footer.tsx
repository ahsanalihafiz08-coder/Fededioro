import React, { useState } from 'react';
import { ChevronDown, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { FilterState, LegalPolicyKey } from '../types/jewellery';

interface FooterProps {
  onOpenCollection: (partial: Partial<FilterState>, title?: string, description?: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenPolicy: (policy: LegalPolicyKey) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCollection,
  onScrollToSection,
  onOpenPolicy,
}) => {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const collectionsLinks = (
    <ul className="space-y-2.5 text-sm text-[#F8F5EF]/80">
      <li>
        <button
          type="button"
          onClick={() =>
            onOpenCollection(
              { category: 'Rings', collectionGroup: 'category:Rings' },
              'Engagement Rings'
            )
          }
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Engagement Rings
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() =>
            onOpenCollection(
              { category: 'Pendants', collectionGroup: 'category:Pendants' },
              'Diamond Pendants'
            )
          }
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Diamond Pendants
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() =>
            onOpenCollection(
              { category: 'Earrings', collectionGroup: 'category:Earrings' },
              'Diamond Earrings'
            )
          }
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Diamond Earrings
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() =>
            onOpenCollection(
              { category: 'Bracelets', collectionGroup: 'category:Bracelets' },
              'Diamond Bracelets'
            )
          }
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Diamond Bracelets
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() =>
            onOpenCollection({ availability: 'ReadyToShip' }, 'Ready to Ship Selection')
          }
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Ready to Ship
        </button>
      </li>
    </ul>
  );

  const serviceLinks = (
    <ul className="space-y-2.5 text-sm text-[#F8F5EF]/80">
      <li>
        <button
          type="button"
          onClick={() => onScrollToSection('bespoke-atelier')}
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Bespoke Atelier
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() => onScrollToSection('diamond-shapes')}
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Diamond Shapes
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() => onScrollToSection('our-story')}
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Our Story
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() => onOpenPolicy('shipping')}
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Insured Delivery
        </button>
      </li>
      <li>
        <button
          type="button"
          onClick={() => onOpenPolicy('returns')}
          className="hover:text-[#C6A46A] transition-colors cursor-pointer text-left"
        >
          Care &amp; Returns
        </button>
      </li>
    </ul>
  );

  const visitUsContent = (
    <div className="space-y-2.5 text-sm text-[#F8F5EF]/80">
      <p className="leading-snug">
        <a
          href={BRAND_INFO.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#C6A46A] transition-colors"
        >
          {BRAND_INFO.address}
        </a>
      </p>
      <p className="text-xs text-[#C6A46A]">
        ★ {BRAND_INFO.rating} ({BRAND_INFO.reviewCount} reviews)
      </p>
      <p className="tabular-nums text-[#F8F5EF]">{BRAND_INFO.phoneDisplay}</p>
      <p className="break-all">
        <a
          href={BRAND_INFO.emailHref}
          className="hover:text-[#C6A46A] transition-colors"
        >
          {BRAND_INFO.emailDisplay}
        </a>
      </p>
      <div className="pt-1 flex flex-wrap gap-3 text-xs uppercase tracking-[0.08em]">
        <a
          href={BRAND_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#C6A46A] hover:text-[#F8F5EF]"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <a
          href={BRAND_INFO.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#C6A46A] hover:text-[#F8F5EF]"
        >
          <Instagram className="w-3.5 h-3.5" />
          <span>Instagram</span>
        </a>
        <a
          href={BRAND_INFO.facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#C6A46A] hover:text-[#F8F5EF]"
        >
          <span>Facebook</span>
        </a>
      </div>
    </div>
  );

  return (
    <footer className="bg-[#2C221E] text-[#F8F5EF] pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop 4-Column Layout with Explicit Spacing to Prevent Brand Overlap */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#F8F5EF]/15">
          <div className="md:col-span-4 min-w-0 pr-4">
            <span className="block font-serif-luxury text-2xl lg:text-3xl font-semibold text-[#F8F5EF] leading-tight">
              {BRAND_INFO.name}
            </span>
            <p className="mt-3 text-sm text-[#F8F5EF]/75 leading-relaxed">
              Luxury fine jewellery and natural &amp; lab-grown diamond creations crafted in Platinum and 18K Solid Gold in Izegem, Belgium.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={BRAND_INFO.phoneHref}
                aria-label={`Call ${BRAND_INFO.name}`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${BRAND_INFO.name}`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.emailHref}
                aria-label={`Email ${BRAND_INFO.name}`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BRAND_INFO.name} on Instagram`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BRAND_INFO.name} on Facebook`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 min-w-0">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C6A46A] mb-4">
              COLLECTIONS
            </h3>
            {collectionsLinks}
          </div>

          <div className="md:col-span-2 min-w-0">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C6A46A] mb-4">
              SERVICE &amp; INFORMATION
            </h3>
            {serviceLinks}
          </div>

          <div className="md:col-span-3 min-w-0">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C6A46A] mb-4">
              VISIT US
            </h3>
            {visitUsContent}
          </div>
        </div>

        {/* Mobile Brand Info + Expandable Accordions */}
        <div className="md:hidden pb-6 border-b border-[#F8F5EF]/15">
          <div className="pb-6 border-b border-[#F8F5EF]/15">
            <span className="font-serif-luxury text-2xl font-semibold text-[#F8F5EF]">
              {BRAND_INFO.name}
            </span>
            <p className="mt-2.5 text-sm text-[#F8F5EF]/75 leading-relaxed">
              Luxury fine jewellery and natural &amp; lab-grown diamond creations crafted in Platinum and 18K Solid Gold in Izegem, Belgium.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={BRAND_INFO.phoneHref}
                aria-label={`Call ${BRAND_INFO.name}`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF]"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${BRAND_INFO.name}`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF]"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.emailHref}
                aria-label={`Email ${BRAND_INFO.name}`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF]"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BRAND_INFO.name} on Instagram`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF]"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BRAND_INFO.name} on Facebook`}
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#F8F5EF]"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                </svg>
              </a>
            </div>
          </div>

          {[
            { id: 'collections', title: 'COLLECTIONS', content: collectionsLinks },
            { id: 'service', title: 'SERVICE & INFORMATION', content: serviceLinks },
            { id: 'visit', title: 'VISIT US', content: visitUsContent },
          ].map((acc) => {
            const isOpen = openAccordion === acc.id;
            return (
              <div key={acc.id} className="border-b border-[#F8F5EF]/15 last:border-b-0">
                <button
                  type="button"
                  onClick={() => toggleAccordion(acc.id)}
                  className="w-full py-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#C6A46A] cursor-pointer"
                >
                  <span>{acc.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && <div className="pb-4">{acc.content}</div>}
              </div>
            );
          })}
        </div>

        {/* Neutral Informational Grading & Payment Notes */}
        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F8F5EF]/70">
          <div className="space-y-1">
            <p>
              Diamond grading report references (such as GIA, HRD, or IGI) are supplied on an item-by-item basis where applicable.
            </p>
            <p>
              Default pricing in AED. Direct invoicing and payment arrangements confirmed upon order review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('shipping')}
              className="hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              Shipping Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('returns')}
              className="hover:text-[#C6A46A] transition-colors cursor-pointer"
            >
              Returns Policy
            </button>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#F8F5EF]/10 text-[11px] text-[#F8F5EF]/55">
          © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
