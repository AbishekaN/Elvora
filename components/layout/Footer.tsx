import {
  FaInstagram as Instagram,
  FaYoutube as Youtube,
} from "react-icons/fa";
import Link from "next/link";
import CopyrightYear from "@/components/layout/CopyrightYear";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Women", href: "/#new-arrivals" },
      { label: "Men", href: "/#new-arrivals" },
      { label: "New arrivals", href: "/#new-arrivals" },
      { label: "Collections", href: "/#collections" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Shipping & returns", href: "mailto:hello@elvora.example" },
      { label: "Size guide", href: "mailto:hello@elvora.example" },
      { label: "Contact", href: "mailto:hello@elvora.example" },
      { label: "Our story", href: "/#our-story" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black px-5 pb-6 pt-12 text-brand-white sm:px-8 sm:pt-16 lg:px-12">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-10 border-b border-brand-white/20 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:pb-14">
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-heading text-3xl uppercase tracking-[0.2em]"
            >
              ELVORA
            </Link>
            <p className="mt-3 font-sans text-xs leading-6 text-brand-white/60">
              Timeless Style. Modern Elegance.
              <br />
              Considered essentials, made for every day.
            </p>
          </div>
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-white/55">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-xs text-brand-white/85 transition-colors hover:text-brand-champagne"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="font-sans text-[9px] uppercase tracking-[0.18em] text-brand-white/55">
              Follow along
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                aria-label="ELVORA on Instagram"
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-10 items-center justify-center border border-brand-white/25 transition-colors hover:border-brand-champagne hover:text-brand-champagne"
              >
                <Instagram aria-hidden="true" size={17} />
              </a>
              <a
                href="https://www.youtube.com/"
                aria-label="ELVORA on YouTube"
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-10 items-center justify-center border border-brand-white/25 transition-colors hover:border-brand-champagne hover:text-brand-champagne"
              >
                <Youtube aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-5 font-sans text-[9px] uppercase tracking-[0.12em] text-brand-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> ELVORA. All rights reserved.
          </p>
          <p>Designed with intention in Scandinavia.</p>
        </div>
      </div>
    </footer>
  );
}
