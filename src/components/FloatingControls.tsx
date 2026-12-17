import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Send, Sparkles, X } from 'lucide-react';
import { BRAND_INFO, CATALOG_PRODUCTS, DIAMOND_SHAPES, RING_SETTINGS } from '../data/catalog';
import { CurrencyCode, FilterState, LanguageCode } from '../types/jewellery';
import { formatAed } from './ProductCard';

interface FloatingControlsProps {
  language: LanguageCode;
  currency: CurrencyCode;
  onSelectLocale: (lang: LanguageCode, curr: CurrencyCode) => void;
  onOpenProduct: (id: string) => void;
  onOpenCollection: (partial: Partial<FilterState>, title?: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const LOCALE_OPTIONS: {
  id: string;
  label: string;
  lang: LanguageCode;
  currency: CurrencyCode;
  flag: 'ae' | 'gb' | 'us' | 'eu';
}[] = [
  { id: 'en-AED', label: 'English / AED', lang: 'en', currency: 'AED', flag: 'ae' },
  { id: 'ar-AED', label: 'العربية / AED', lang: 'ar', currency: 'AED', flag: 'ae' },
  { id: 'en-GBP', label: 'English / GBP', lang: 'en', currency: 'GBP', flag: 'gb' },
  { id: 'en-USD', label: 'English / USD', lang: 'en', currency: 'USD', flag: 'us' },
  { id: 'en-EUR', label: 'English / EUR', lang: 'en', currency: 'EUR', flag: 'eu' },
];

const FlagIcon: React.FC<{ code: 'ae' | 'gb' | 'us' | 'eu' }> = ({ code }) => {
  switch (code) {
    case 'ae':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="20" height="4.67" y="0" fill="#00732F" />
          <rect width="20" height="4.67" y="4.67" fill="#FFFFFF" />
          <rect width="20" height="4.66" y="9.34" fill="#2C221E" />
          <rect width="5.5" height="14" x="0" y="0" fill="#CE1126" />
        </svg>
      );
    case 'gb':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="20" height="14" fill="#24385B" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M10 0V14M0 7H20" stroke="#B62632" strokeWidth="2" />
        </svg>
      );
    case 'us':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="20" height="14" fill="#FFFFFF" />
          <rect width="20" height="2" y="0" fill="#B22234" />
          <rect width="20" height="2" y="4" fill="#B22234" />
          <rect width="20" height="2" y="8" fill="#B22234" />
          <rect width="20" height="2" y="12" fill="#B22234" />
          <rect width="9" height="8" fill="#3C3B6E" />
        </svg>
      );
    case 'eu':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0" aria-hidden="true">
          <rect width="20" height="14" fill="#294370" />
          <circle cx="10" cy="7" r="4" fill="none" stroke="#C6A46A" strokeWidth="1.2" strokeDasharray="1 1.6" />
        </svg>
      );
  }
};

interface ConciergeSuggestion {
  label: string;
  action: () => void;
}

interface ConciergeMessage {
  role: 'assistant' | 'user';
  text: string;
  suggestions?: ConciergeSuggestion[];
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  language,
  currency,
  onSelectLocale,
  onOpenProduct,
  onOpenCollection,
  onScrollToSection,
}) => {
  const [localeOpen, setLocaleOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [panelMaxHeight, setPanelMaxHeight] = useState<number>(440);

  const messagesScrollRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<ConciergeMessage[]>([
    {
      role: 'assistant',
      text: `Welcome to ${BRAND_INFO.name}! Ask me how to order, how to book a private appointment, or explore our engagement rings, diamond shapes, bespoke atelier, and Izegem boutique.`,
      suggestions: [
        {
          label: 'How to Order / Buy',
          action: () => {
            setMessages((prev) => [
              ...prev,
              { role: 'user', text: 'How can I order or buy a piece?' },
              buildConciergeReply('how to order and buy'),
            ]);
          },
        },
        {
          label: 'Book an Appointment',
          action: () => {
            setMessages((prev) => [
              ...prev,
              { role: 'user', text: 'How do I book an appointment?' },
              buildConciergeReply('how to book an appointment'),
            ]);
          },
        },
        {
          label: 'View Ready-to-Ship Pieces',
          action: () => {
            onOpenCollection({ availability: 'ReadyToShip' }, 'Ready to Ship Selection');
            setConciergeOpen(false);
          },
        },
      ],
    },
  ]);

  const activeOption =
    LOCALE_OPTIONS.find((o) => o.lang === language && o.currency === currency) ||
    LOCALE_OPTIONS[0];

  const scrollToLatestMessage = useCallback(() => {
    requestAnimationFrame(() => {
      const el = messagesScrollRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    if (conciergeOpen) {
      scrollToLatestMessage();
    }
  }, [messages, conciergeOpen, scrollToLatestMessage]);

  useEffect(() => {
    if (!conciergeOpen) return;
    const updateViewportHeight = () => {
      const vvHeight = window.visualViewport?.height || window.innerHeight;
      setPanelMaxHeight(Math.max(260, Math.min(440, Math.floor(vvHeight - 96))));
      scrollToLatestMessage();
    };

    updateViewportHeight();
    window.addEventListener('resize', updateViewportHeight);
    window.visualViewport?.addEventListener('resize', updateViewportHeight);
    return () => {
      window.removeEventListener('resize', updateViewportHeight);
      window.visualViewport?.removeEventListener('resize', updateViewportHeight);
    };
  }, [conciergeOpen, scrollToLatestMessage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLocaleOpen(false);
        setConciergeOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const buildConciergeReply = (rawQuery: string): ConciergeMessage => {
    const q = rawQuery.trim();
    const lower = q.toLowerCase();

    // 1. Friendly Greetings
    if (
      /^(hi|hello|hey|good morning|good afternoon|good evening|hallo|bonjour|hoi|salam|مرحبا)[\s!.,?]*$/i.test(
        lower
      )
    ) {
      return {
        role: 'assistant',
        text: `Hello and welcome to ${BRAND_INFO.name}! How may I assist you today? You can ask about engagement ring settings, diamond shapes, bespoke commissions, shipping, or our Izegem boutique.`,
        suggestions: [
          {
            label: 'Explore Engagement Rings',
            action: () => {
              onOpenCollection({ category: 'Rings' }, 'Engagement Rings');
              setConciergeOpen(false);
            },
          },
          {
            label: 'Bespoke Consultation',
            action: () => {
              onScrollToSection('bespoke-atelier');
              setConciergeOpen(false);
            },
          },
          {
            label: 'Boutique & Contact Info',
            action: () => {
              setMessages((prev) => [
                ...prev,
                { role: 'user', text: 'Where is your boutique located?' },
                buildConciergeReply('location address contact'),
              ]);
            },
          },
        ],
      };
    }

    // 2. How to Order / Buy / Purchase / Payment / Checkout
    if (/\b(order|buy|purchase|checkout|pay|payment|bag|cart|invoice|how to get)\b/.test(lower)) {
      return {
        role: 'assistant',
        text: `To order from ${BRAND_INFO.name}: open any piece, select your preferred precious metal (Platinum or 18K Gold) and ring size, then tap "Add to Bag" or "Buy Now". You can review your summary in the Shopping Bag and confirm directly via WhatsApp (${BRAND_INFO.phoneDisplay}) or email (${BRAND_INFO.emailDisplay}) for official invoicing and complimentary insured delivery.`,
        suggestions: [
          {
            label: 'Browse Ready to Ship',
            action: () => {
              onOpenCollection({ availability: 'ReadyToShip' }, 'Ready to Ship Selection');
              setConciergeOpen(false);
            },
          },
          {
            label: 'Order via WhatsApp',
            action: () => {
              window.open(BRAND_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
            },
          },
        ],
      };
    }

    // 3. How to Book an Appointment / Consultation
    if (
      /\b(appointment|book|booking|schedule|reserve|consultation|consult|meeting|meet)\b/.test(
        lower
      )
    ) {
      return {
        role: 'assistant',
        text: `You can book a private appointment at ${BRAND_INFO.name} (${BRAND_INFO.address}) in two ways: open our Enquiry Form under "One of a Kind. Made for You." and select "Private Appointment", or message/call us directly on WhatsApp at ${BRAND_INFO.phoneDisplay} or ${BRAND_INFO.emailDisplay}.`,
        suggestions: [
          {
            label: 'Open Appointment Form',
            action: () => {
              onScrollToSection('bespoke-atelier');
              setConciergeOpen(false);
            },
          },
          {
            label: 'Book via WhatsApp',
            action: () => {
              window.open(BRAND_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
            },
          },
          {
            label: 'Boutique Directions',
            action: () => {
              window.open(BRAND_INFO.mapsHref, '_blank', 'noopener,noreferrer');
            },
          },
        ],
      };
    }

    // 4. Boutique Address, Directions & Reviews
    if (
      /\b(address|location|where|belgium|izegem|visit|boutique|store|shop|directions|map|review|rating|stars)\b/.test(
        lower
      )
    ) {
      return {
        role: 'assistant',
        text: `${BRAND_INFO.name} is located at ${BRAND_INFO.address}. Clients rate us ${BRAND_INFO.rating} stars across ${BRAND_INFO.reviewCount} reviews. You can reach us at ${BRAND_INFO.phoneDisplay} or ${BRAND_INFO.emailDisplay}.`,
        suggestions: [
          {
            label: 'Open in Google Maps',
            action: () => {
              window.open(BRAND_INFO.mapsHref, '_blank', 'noopener,noreferrer');
            },
          },
          {
            label: 'Message on WhatsApp',
            action: () => {
              window.open(BRAND_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
            },
          },
        ],
      };
    }

    // 3. Direct Contact, Phone, WhatsApp, Email, Social Media
    if (
      /\b(contact|phone|call|whatsapp|email|mail|instagram|facebook|social|reach|speak|talk)\b/.test(
        lower
      )
    ) {
      return {
        role: 'assistant',
        text: `You can reach ${BRAND_INFO.name} directly by Phone or WhatsApp at ${BRAND_INFO.phoneDisplay}, or by email at ${BRAND_INFO.emailDisplay}. Follow us on Instagram (${BRAND_INFO.instagramHandle}) and Facebook (facebook.com/fededioro).`,
        suggestions: [
          {
            label: 'Chat on WhatsApp',
            action: () => {
              window.open(BRAND_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
            },
          },
          {
            label: 'Follow on Instagram',
            action: () => {
              window.open(BRAND_INFO.instagramHref, '_blank', 'noopener,noreferrer');
            },
          },
          {
            label: 'Visit Facebook',
            action: () => {
              window.open(BRAND_INFO.facebookHref, '_blank', 'noopener,noreferrer');
            },
          },
        ],
      };
    }

    // 4. Bespoke Process & Custom Design
    if (/\b(bespoke|custom|made for you|cad|design my|commission|engrav)\b/.test(lower)) {
      return {
        role: 'assistant',
        text: `Our Bespoke Atelier guides you through 4 steps: 1) Personal Consultation, 2) 3D CAD Design, 3) Handcrafted Creation in Platinum or 18K Solid Gold, and 4) Final Presentation. Submit an enquiry in the Bespoke section or message us on WhatsApp (${BRAND_INFO.phoneDisplay}).`,
        suggestions: [
          {
            label: 'Open Bespoke Atelier',
            action: () => {
              onScrollToSection('bespoke-atelier');
              setConciergeOpen(false);
            },
          },
          {
            label: 'WhatsApp Consultation',
            action: () => {
              window.open(BRAND_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
            },
          },
        ],
      };
    }

    // 5. Shipping, Delivery, Returns & Sizing
    if (
      /\b(ship|shipping|deliver|delivery|return|returns|refund|exchange|size|resize|sizing|pack|packaging|time|long)\b/.test(
        lower
      )
    ) {
      return {
        role: 'assistant',
        text: `${BRAND_INFO.name} offers complimentary insured delivery on eligible orders in discreet, tamper-evident packaging with signature confirmation. Ready-to-Ship pieces dispatch promptly, while bespoke pieces are crafted to order. Unworn Ready-to-Ship pieces can be reviewed for return or resizing via ${BRAND_INFO.emailDisplay} or ${BRAND_INFO.phoneDisplay}.`,
        suggestions: [
          {
            label: 'Browse Ready to Ship',
            action: () => {
              onOpenCollection({ availability: 'ReadyToShip' }, 'Ready to Ship Selection');
              setConciergeOpen(false);
            },
          },
        ],
      };
    }

    // 6. Natural vs Lab-Grown Diamonds & Certification
    if (
      /\b(natural|lab|lab-grown|lab grown|certified|certificate|gia|igi|hrd|origin|quality)\b/.test(
        lower
      ) &&
      !CATALOG_PRODUCTS.some((p) => p.name.toLowerCase().includes(lower))
    ) {
      return {
        role: 'assistant',
        text: `${BRAND_INFO.name} offers both Natural and Lab-Grown diamonds across Platinum, 18K Yellow Gold, 18K White Gold, and 18K Rose Gold. Stones are visually inspected under a 10x loupe and independent grading details (GIA, HRD, or IGI where applicable) are provided upon confirmation.`,
        suggestions: [
          {
            label: 'Explore Natural Diamonds',
            action: () => {
              onOpenCollection({ origin: 'Natural' }, 'Natural Diamonds');
              setConciergeOpen(false);
            },
          },
          {
            label: 'Explore Lab-Grown Diamonds',
            action: () => {
              onOpenCollection({ origin: 'Lab Grown' }, 'Lab-Grown Diamonds');
              setConciergeOpen(false);
            },
          },
        ],
      };
    }

    // 7. Ring Settings Match
    const matchedSetting = RING_SETTINGS.find((s) => lower.includes(s.label.toLowerCase()));
    if (matchedSetting) {
      const settingItems = CATALOG_PRODUCTS.filter(
        (p) => p.collectionGroup === `setting:${matchedSetting.id}`
      ).slice(0, 2);
      return {
        role: 'assistant',
        text: `We curate ${matchedSetting.label} engagement rings crafted in Platinum and 18K Gold. Here are two highlights from the ${matchedSetting.label} collection:`,
        suggestions: [
          ...settingItems.map((m) => ({
            label: `${m.name} (${formatAed(m.priceAed)})`,
            action: () => {
              onOpenProduct(m.id);
              setConciergeOpen(false);
            },
          })),
          {
            label: `View All ${matchedSetting.label} Rings`,
            action: () => {
              onOpenCollection(
                {
                  category: 'Rings',
                  setting: matchedSetting.id,
                  collectionGroup: `setting:${matchedSetting.id}`,
                },
                `${matchedSetting.label} Engagement Rings`
              );
              setConciergeOpen(false);
            },
          },
        ],
      };
    }

    // 8. Diamond Shapes Match
    const matchedShape = DIAMOND_SHAPES.find((d) => lower.includes(d.label.toLowerCase()));
    if (matchedShape) {
      const shapeItems = CATALOG_PRODUCTS.filter(
        (p) => p.collectionGroup === `shape:${matchedShape.id}` || p.shape === matchedShape.id
      ).slice(0, 2);
      return {
        role: 'assistant',
        text: `Here are curated ${matchedShape.label}-cut pieces from ${BRAND_INFO.name}:`,
        suggestions: [
          ...shapeItems.map((m) => ({
            label: `${m.name} (${formatAed(m.priceAed)})`,
            action: () => {
              onOpenProduct(m.id);
              setConciergeOpen(false);
            },
          })),
          {
            label: `All ${matchedShape.label} Cut Diamonds`,
            action: () => {
              onOpenCollection(
                { shape: matchedShape.id, collectionGroup: `shape:${matchedShape.id}` },
                `${matchedShape.label} Cut Diamonds`
              );
              setConciergeOpen(false);
            },
          },
        ],
      };
    }

    // 9. Broad Catalog Token Search (categories, metals, carat weights, keywords)
    const tokens = lower.split(/\s+/).filter((w) => w.length >= 2);
    const matchedProducts = CATALOG_PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.category} ${p.origin} ${p.shape} ${p.setting ?? ''} ${p.carat} ${p.metals.join(' ')} ${p.shortDescription}`.toLowerCase();
      return tokens.every((tok) => hay.includes(tok));
    }).slice(0, 3);

    if (matchedProducts.length > 0) {
      return {
        role: 'assistant',
        text: `Here are ${matchedProducts.length === 1 ? 'a piece' : 'pieces'} from ${BRAND_INFO.name} matching "${q}":`,
        suggestions: matchedProducts.map((m) => ({
          label: `${m.name} (${formatAed(m.priceAed)})`,
          action: () => {
            onOpenProduct(m.id);
            setConciergeOpen(false);
          },
        })),
      };
    }

    // 10. Helpful Overview Response
    return {
      role: 'assistant',
      text: `At ${BRAND_INFO.name}, you can explore 7 engagement ring settings (Solitaire, Halo, Side Stone, Trilogy, Under Halo, Toi-et-Moi, Gemstone), 9 diamond shapes, pendants, earrings, and bracelets—or speak with us directly on ${BRAND_INFO.phoneDisplay}.`,
      suggestions: [
        {
          label: 'Open Full Catalog',
          action: () => {
            onOpenCollection({}, 'Complete Collection');
            setConciergeOpen(false);
          },
        },
        {
          label: 'Ready to Ship',
          action: () => {
            onOpenCollection({ availability: 'ReadyToShip' }, 'Ready to Ship Selection');
            setConciergeOpen(false);
          },
        },
        {
          label: 'Contact via WhatsApp',
          action: () => {
            window.open(BRAND_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
          },
        },
      ],
    };
  };

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;

    const reply = buildConciergeReply(q);
    setMessages((prev) => [...prev, { role: 'user', text: q }, reply]);
    setChatInput('');
    scrollToLatestMessage();
  };

  return (
    <>
      {/* 17F — BOTTOM-LEFT FLOATING LANGUAGE / CURRENCY SWITCHER */}
      <div
        className="fixed left-3 sm:left-5 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40"
        dir="ltr"
      >
        {localeOpen && (
          <div
            role="menu"
            aria-label="Language and currency options"
            className="mb-2 w-60 rounded-2xl bg-[#FFFFFF] border border-[#2C221E]/15 shadow-xl p-1.5 text-[#2C221E]"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const selected = opt.id === activeOption.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectLocale(opt.lang, opt.currency);
                    setLocaleOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#2C221E] text-[#F8F5EF] font-medium'
                      : 'hover:bg-[#EAE2D6] text-[#2C221E]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FlagIcon code={opt.flag} />
                    <span>{opt.label}</span>
                  </span>
                  {opt.currency !== 'AED' && (
                    <span className="text-[10px] opacity-75">AED base</span>
                  )}
                </button>
              );
            })}

            {currency !== 'AED' && (
              <p className="mt-1 px-2.5 py-1.5 rounded-lg bg-[#EAE2D6] text-[10px] text-[#2C221E] leading-snug">
                Exchange rates are not configured; product prices remain displayed in AED.
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => setLocaleOpen((prev) => !prev)}
          aria-expanded={localeOpen}
          aria-label="Change language or currency"
          className="h-10 px-3.5 rounded-full bg-[#FFFFFF] text-[#2C221E] border border-[#2C221E]/18 shadow-lg flex items-center gap-2 text-xs font-medium hover:bg-[#F3EDE2] transition-colors cursor-pointer"
        >
          <FlagIcon code={activeOption.flag} />
          <span>{activeOption.lang === 'ar' ? 'العربية / AED' : 'English / AED'}</span>
          <ArrowUp
            className={`w-3.5 h-3.5 transition-transform ${
              localeOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
        {currency !== 'AED' && !localeOpen && (
          <div className="mt-1 px-2.5 py-1 rounded-md bg-[#2C221E] text-[#F8F5EF] text-[10px] shadow">
            {currency} conversion unavailable · Showing AED
          </div>
        )}
      </div>

      {/* 17G & 17H — BOTTOM-RIGHT STACKED JEWELLERY CONCIERGE & WHATSAPP */}
      <div
        className="fixed right-3 sm:right-5 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2.5"
        dir="ltr"
      >
        {/* Jewellery Concierge Panel */}
        {conciergeOpen && (
          <div
            role="dialog"
            aria-label="Fededioro Jewellery Concierge"
            style={{ maxHeight: `${panelMaxHeight}px` }}
            className="mb-1 w-[calc(100vw-1.5rem)] max-w-xs sm:max-w-sm rounded-2xl bg-[#F8F5EF] border border-[#2C221E]/20 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="bg-[#2C221E] text-[#F8F5EF] px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C6A46A]">
                  {BRAND_INFO.name} Jewellery Concierge
                </p>
                <p className="text-[11px] text-[#F8F5EF]/80">
                  Rings, diamonds, bespoke &amp; boutique guide
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConciergeOpen(false)}
                aria-label="Close concierge"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#382B25] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={messagesScrollRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 space-y-3 text-xs"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`px-3 py-2 rounded-xl max-w-[90%] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#2C221E] text-[#F8F5EF]'
                        : 'bg-[#EAE2D6] text-[#2C221E]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.suggestions && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((s) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={s.action}
                          className="px-2.5 py-1.5 rounded-full bg-[#F3EDE2] border border-[#2C221E]/20 text-[11px] font-medium text-[#2C221E] hover:bg-[#2C221E] hover:text-[#F8F5EF] transition-colors cursor-pointer text-left"
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="h-px" aria-hidden="true" />
            </div>

            <form
              onSubmit={handleConciergeSubmit}
              className="p-2.5 border-t border-[#2C221E]/12 bg-[#F3EDE2] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onFocus={() => {
                  setTimeout(() => scrollToLatestMessage(), 180);
                }}
                placeholder="Ask how to order, book, or explore..."
                className="flex-1 h-9 px-3 rounded-full bg-[#F8F5EF] border border-[#2C221E]/15 text-xs focus:outline-none focus:border-[#2C221E]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#2C221E] text-[#F8F5EF] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        {/* 17G — Jewellery Concierge Circular Button (46px) */}
        <button
          type="button"
          onClick={() => setConciergeOpen((prev) => !prev)}
          aria-label="Open Jewellery Concierge"
          className="w-[46px] h-[46px] rounded-full bg-[#2C221E] text-[#F8F5EF] border border-[#C6A46A]/45 shadow-lg flex items-center justify-center hover:bg-[#382B25] transition-colors cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-[#C6A46A]" />
        </button>

        {/* 17H — Original WhatsApp Circular Button (46px, #25D366 + Official WhatsApp Icon) */}
        <a
          href={BRAND_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-[46px] h-[46px] rounded-full bg-[#25D366] text-[#FFFFFF] shadow-lg flex items-center justify-center hover:bg-[#1EBE5D] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
            <path
              d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2zm5.82 14.22c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z"
              fill="#FFFFFF"
            />
          </svg>
        </a>
      </div>
    </>
  );
};
