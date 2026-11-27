import { primaryNavigation, socialLinks } from '../data/team';
import { Brand } from './Brand';
import { Navigation } from './Navigation';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="l-site-footer" id="contacts">
      <div className="l-container l-site-footer__inner">
        <Brand compact />
        <Navigation aria-label="Footer navigation" items={primaryNavigation} variant="footer" />
        <SocialLinks links={socialLinks} variant="footer" />
        <p className="l-site-footer__meta">© {new Date().getFullYear()} ITLIFE. Made with care.</p>
      </div>
    </footer>
  );
}
