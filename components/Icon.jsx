/* A Phosphor bold icon, as the stylesheet expects it. */
export default function Icon({ name }) {
  return <i className={`ph-duotone ph-${name} ph`} aria-hidden="true" />;
}
