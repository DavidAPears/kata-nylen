import { ExternalAnchor } from "@/components/primitives";

/**
 * A photographer's credit, e.g. "Foto: Karin Boo".
 *
 * Renders nothing without a name, because an empty "Foto:" is worse than
 * silence. The name links out when we know where the photographer lives on
 * the web: naming someone without letting a reader find them is only half a
 * credit, and the link is worth something to them.
 */
export function PhotoCredit({
  label,
  name,
  url,
  className = "",
}: {
  label: string;
  name?: string;
  url?: string;
  className?: string;
}) {
  if (!name) return null;
  return (
    <p className={`text-sm text-[var(--color-ink-muted)] ${className}`}>
      {label}: {url ? <ExternalAnchor href={url}>{name}</ExternalAnchor> : name}
    </p>
  );
}
