/* A Phosphor bold icon, as the stylesheet expects it. */
export default function Icon({ name }) {
  return <i className={`ph-bold ph-${name} ph`} aria-hidden="true" />;
}
