'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';

/* "EN" in the header (2026-12-09): opens the page you are on in English through Google Translate, which works in
   every browser and on every phone. The site itself stays in Italian; nothing is loaded from Google until the
   visitor taps. Until the page knows its own address, the link translates the home page of the live site. */
const translated = url => `https://translate.google.com/translate?sl=it&tl=en&hl=en&u=${encodeURIComponent(url)}`;

export default function Translate({ origin }) {
  const pathname = usePathname();
  const [href, setHref] = useState(translated(origin + '/'));
  useEffect(() => {
    setHref(translated(window.location.origin + pathname));
  }, [pathname]);
  return (
    <a className="header-lang" href={href} hrefLang="en" lang="en" rel="nofollow noopener" target="_blank" aria-label="Read this page in English (Google Translate)" title="Read this page in English">
      <Icon name="translate" /><span aria-hidden="true">EN</span>
    </a>
  );
}
