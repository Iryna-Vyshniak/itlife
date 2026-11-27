import { primaryNavigation } from '../data/team';
import { Brand } from './Brand';
import { Navigation } from './Navigation';

export function Header() {
  return (
    <header className="l-site-header" id="top">
      <div className="l-container l-site-header__inner">
        <Brand />
        <Navigation aria-label="Primary navigation" items={primaryNavigation} />
        <a className="m-button m-button--outline" href="#contacts">Callback</a>
      </div>
    </header>
  );
}
