import type { ComponentProps } from 'react';

interface NavigationItem {
  label: string;
  href: string;
  isCurrent?: boolean;
}

interface NavigationProps extends ComponentProps<'nav'> {
  items: readonly NavigationItem[];
  variant?: 'header' | 'footer';
}

export function Navigation({ items, variant = 'header', ...navProps }: NavigationProps) {
  return (
    <nav {...navProps}>
      <ul className={`m-nav m-nav--${variant}`}>
        {items.map(({ label, href, isCurrent }) => (
          <li key={label} className="m-nav__item">
            <a className="m-nav__link" href={href} aria-current={isCurrent ? 'page' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
