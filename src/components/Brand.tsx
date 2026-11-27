interface BrandProps {
  compact?: boolean;
  href?: string;
  isHome?: boolean;
}

export function Brand({
  compact = false,
  href = '/',
  isHome = false,
}: BrandProps) {
  return (
    <a
      className={compact ? 'm-brand m-brand--compact' : 'm-brand'}
      href={href}
      aria-label="ITLIFE — Home"
      aria-current={isHome ? 'page' : undefined}
    >
      <img
        className="m-brand__mark"
        src="/logo.svg"
        width="170"
        height="60"
        alt=""
        decoding="async"
        fetchPriority="high"
      />
    </a>
  );
}