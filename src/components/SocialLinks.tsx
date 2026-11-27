import type { SocialLink } from '../types/team';

interface SocialLinksProps {
  links: readonly SocialLink[];
  variant: 'tile' | 'footer';
  ownerName?: string;
}

export function SocialLinks({
  links,
  variant,
  ownerName = 'ITLIFE',
}: SocialLinksProps) {
  return (
    <ul
      className={`m-social-links m-social-links--${variant}`}
      aria-label={`${ownerName} social profiles`}
    >
      {links.map(({ label, network, href }) => {
        const defaultIcon =
          variant === 'footer'
            ? `/icons/${network}.svg`
            : `/icons/${network}-blue.svg`;
        const activeIcon =
          variant === 'footer'
            ? `/icons/${network}-blue.svg`
            : `/icons/${network}.svg`;

        return (
          <li key={network} className="m-social-links__item">
            <a
              className="m-social-links__link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="m-social-links__icon m-social-links__icon--default"
                src={defaultIcon}
                width="42"
                height="42"
                alt=""
                decoding="async"
              />
              <img
                className="m-social-links__icon m-social-links__icon--active"
                src={activeIcon}
                width="42"
                height="42"
                alt=""
                decoding="async"
              />
              <span className="u-visually-hidden">
                {ownerName} on {label} (opens in a new tab)
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}