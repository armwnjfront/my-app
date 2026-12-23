import { Heart } from "lucide-react";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/posts", label: "Posts" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link href="/" className="site-brand" aria-label="next.app home">
          <span className="site-brand__mark" aria-hidden="true">
            N
          </span>
          <span>next.app</span>
        </Link>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <Link className="site-footer__link" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-footer__meta">
          <p className="site-footer__copyright">
            &copy; {new Date().getFullYear()} next.app. All rights reserved.
          </p>
          <span className="site-footer__divider" aria-hidden="true" />
          <p className="site-footer__credit">
            Built with <Heart size={13} aria-hidden="true" /> by a.j
          </p>
        </div>
      </div>
    </footer>
  );
}
