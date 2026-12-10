"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Mail, Phone, X } from "lucide-react";

const PHONE_INTL = "17786080909";
const EMAIL = "info@metrovalleydigital.com";
const WA_MESSAGE =
  "Hi Metro Valley Digital! I'm interested in scaling my business with your SEO, Paid Ads, and Web Engineering services.";

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2a9.88 9.88 0 0 0-8.48 14.96L2 22l5.22-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.1.82.83-3.02-.2-.31a8.15 8.15 0 1 1 6.94 3.83Zm4.48-6.1c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.05-.39-2-1.23-.74-.65-1.24-1.47-1.39-1.72-.15-.25-.02-.39.11-.52.11-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.45.06-.68.32-.23.25-.88.87-.88 2.11s.9 2.45 1.03 2.62c.13.17 1.78 2.72 4.31 3.81.6.26 1.08.42 1.45.53.61.19 1.15.16 1.58.1.49-.07 1.47-.6 1.68-1.19.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.3Z" />
    </svg>
  );
}

export default function ContactFab() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const waUrl = `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(WA_MESSAGE)}`;

  const actions = [
    {
      key: "wa",
      label: "Chat on WhatsApp",
      href: waUrl,
      external: true,
      cls: "cfab-wa",
      icon: <WhatsAppIcon size={26} />,
    },
    {
      key: "mail",
      label: "Send us an email",
      href: `mailto:${EMAIL}`,
      cls: "cfab-mail",
      icon: <Mail size={24} strokeWidth={2} />,
    },
    {
      key: "call",
      label: "Call us",
      href: `tel:+${PHONE_INTL}`,
      cls: "cfab-call",
      icon: <Phone size={23} strokeWidth={2} />,
    },
  ];

  return (
    <>
      <style>{`
        .cfab {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .cfab-item,
        .cfab-main {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: none;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          text-decoration: none !important;
          -webkit-tap-highlight-color: transparent;
        }
        /* three action buttons: stagger up from the main button */
        .cfab-item {
          opacity: 0;
          pointer-events: none;
          transform: translateY(26px) scale(0.4);
          transition: opacity 0.25s ease, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .cfab.open .cfab-item {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0) scale(1);
        }
        /* bottom-most appears first, top-most last */
        .cfab.open .cfab-call { transition-delay: 0.02s; }
        .cfab.open .cfab-mail { transition-delay: 0.08s; }
        .cfab.open .cfab-wa   { transition-delay: 0.14s; }
        .cfab:not(.open) .cfab-wa   { transition-delay: 0.0s; }
        .cfab:not(.open) .cfab-mail { transition-delay: 0.04s; }
        .cfab:not(.open) .cfab-call { transition-delay: 0.08s; }
        .cfab-item:hover { transform: translateY(-3px) scale(1.06) !important; }

        .cfab-wa {
          color: #fff !important;
          background: linear-gradient(135deg, #4ad66d, #25d366 55%, #1fb855);
          box-shadow: 0 8px 20px rgba(37, 211, 102, 0.38);
        }
        .cfab-mail {
          color: #fff !important;
          background: linear-gradient(135deg, #f0607f, #e8446a 55%, #d93a5f);
          box-shadow: 0 8px 20px rgba(232, 68, 106, 0.38);
        }
        .cfab-call,
        .cfab-main-bg {
          background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--primary-color) 78%, #fff),
            var(--primary-color) 60%,
            var(--primary-color-dark)
          );
        }
        .cfab-call {
          color: #0f172a !important;
          box-shadow: 0 8px 20px rgba(var(--primary-color-rgb), 0.4);
        }

        .cfab-main {
          position: relative;
          color: #0f172a;
          box-shadow: 0 10px 26px rgba(var(--primary-color-rgb), 0.45),
            0 0 0 6px rgba(var(--primary-color-rgb), 0.12);
          transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .cfab-main:hover { transform: scale(1.06); }
        .cfab-main:focus-visible,
        .cfab-item:focus-visible {
          outline: 3px solid rgba(15, 23, 42, 0.55);
          outline-offset: 3px;
        }
        .cfab-main .cfab-ico {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.25s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .cfab-main .cfab-ico-close { opacity: 0; transform: rotate(-90deg) scale(0.5); }
        .cfab.open .cfab-main .cfab-ico-chat { opacity: 0; transform: rotate(90deg) scale(0.5); }
        .cfab.open .cfab-main .cfab-ico-close { opacity: 1; transform: rotate(0) scale(1); }
        /* open state: plain white close button like the reference */
        .cfab.open .cfab-main {
          background: #fff;
          box-shadow: 0 6px 18px rgba(15, 23, 42, 0.18);
        }
        .cfab.open .cfab-main .cfab-main-bg { opacity: 0; }
        .cfab-main-bg {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          transition: opacity 0.25s ease;
        }
        @media (max-width: 575px) {
          .cfab { right: 14px; bottom: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cfab-item, .cfab-main, .cfab-main .cfab-ico { transition-duration: 0.01s !important; transition-delay: 0s !important; }
        }
      `}</style>

      <div ref={rootRef} className={`cfab${open ? " open" : ""}`}>
        {actions.map((a) => (
          <a
            key={a.key}
            href={a.href}
            className={`cfab-item ${a.cls}`}
            aria-label={a.label}
            title={a.label}
            tabIndex={open ? 0 : -1}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {a.icon}
          </a>
        ))}

        <button
          type="button"
          className="cfab-main"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close contact options" : "Open contact options"}
        >
          <span className="cfab-main-bg" />
          <span className="cfab-ico cfab-ico-chat">
            <MessageCircle size={26} strokeWidth={2} />
          </span>
          <span className="cfab-ico cfab-ico-close">
            <X size={26} strokeWidth={2.4} />
          </span>
        </button>
      </div>
    </>
  );
}
