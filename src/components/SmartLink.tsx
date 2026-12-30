import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * One link component for the whole site:
 *  - "http…"  → normal external link, new tab
 *  - "#id"    → section on the homepage (works from any page)
 *  - "/path"  → client-side route
 *
 * Security: any scheme other than http(s)/mailto is refused (never emitted as a
 * raw <a href>), which blocks javascript:, data:, vbscript: and other
 * script-bearing URLs. Today every href is static site content, but this makes
 * the component safe to reuse with CMS- or user-supplied links later.
 */

// Strip leading control chars / whitespace the way browsers do before reading a scheme.
const schemeOf = (href: string): string => {
  const cleaned = href.replace(/[\u0000-\u0020\u00a0]+/g, '').toLowerCase();
  const m = /^([a-z][a-z0-9+.-]*):/.exec(cleaned);
  return m ? m[1] : '';
};

export default function SmartLink({ href, children, ...rest }: { href: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { pathname } = useLocation();
  const scheme = schemeOf(href);

  // Absolute links: only allow safe schemes; open external in a new, isolated tab.
  if (scheme) {
    if (scheme === 'http' || scheme === 'https' || scheme === 'mailto') {
      return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
    }
    // Unknown / dangerous scheme (javascript:, data:, …) — render inert.
    // An anchor with no href is not a hyperlink: it cannot navigate or run a
    // script URL, and keeps the AnchorHTMLAttributes spread type-correct.
    return <a role="link" aria-disabled="true" {...rest}>{children}</a>;
  }

  if (href.startsWith('#')) {
    if (pathname === '/') return <a href={href} {...rest}>{children}</a>;
    return <Link to={`/${href}`} {...rest}>{children}</Link>;
  }
  // Relative path → client-side route.
  return <Link to={href} {...rest}>{children}</Link>;
}
