import { teamMembers } from '../data/team';
import { SocialLinks } from './SocialLinks';

export function TeamSection() {
  return (
    <section className="l-section l-section--team" id="about" aria-labelledby="team-heading">
      <div className="l-container">
        <header className="m-section-heading">
          <h1 id="team-heading" className="m-section-heading__title">Who we are</h1>
          <p className="m-section-heading__summary">
            We are a compact team of designers and makers building clear, useful digital experiences.
          </p>
        </header>

        <ul className="m-team-grid" aria-label="ITLIFE team members">
          {teamMembers.map((member) => (
            <li key={member.id} className="m-team-grid__item">
              <article className="m-team-card">
                <div className="m-team-card__media">
                  <img
                    className="m-team-card__image"
                    src={member.image}
                    width="270"
                    height="270"
                    alt={`Portrait of ${member.name}`}
                    decoding="async"
                  />
                  <div className="m-team-card__overlay">
                    <SocialLinks links={member.socials} ownerName="{member.name}" variant="tile"/>
                  </div>
                </div>
                <h2 className="m-team-card__name">{member.name}</h2>
                <p className="m-team-card__role">{member.role}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}