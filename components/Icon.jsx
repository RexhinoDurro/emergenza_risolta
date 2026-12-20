import { v } from '@/lib/icons-version.json';

/* A Phosphor Duotone icon from the site's sprite (public/icons.svg, written by scripts/icons.js), with the class
   names the stylesheet expects. */
export const iconHref = name => `/icons.svg?v=${v}#${name}`;

export default function Icon({ name }) {
  return (
    <svg className={`ph-duotone ph-${name} ph`} aria-hidden="true" focusable="false">
      <use href={iconHref(name)} />
    </svg>
  );
}
