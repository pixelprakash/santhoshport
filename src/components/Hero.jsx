import { featuredIn, profile } from '../content.js'
import { ArrowLink, NewTabHint, externalProps } from './ui.jsx'

export default function Hero() {
  return (
    <>
      <section id="top" className="hero">
        <div className="hero__copy">
          <h1>
            <span>{profile.firstName}</span> <span>{profile.lastName}</span>
          </h1>
          <ul className="hero__roles">
            {profile.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <p className="hero__tagline">{profile.headline}</p>
          <div className="hero__actions">
            <ArrowLink href="#videos" solid>Watch the videos</ArrowLink>
            <ArrowLink href="#work">See my work</ArrowLink>
          </div>
        </div>

        <figure className="hero__portrait">
          <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="500" height="688" />
        </figure>
      </section>

      <section className="featured" aria-labelledby="featured-title">
        <div className="wrap featured__row">
          <h2 id="featured-title">As covered by</h2>
          <ul>
            {featuredIn.map((item) => (
              <li key={item.outlet}>
                <a href={item.url} {...externalProps}>
                  {item.outlet}
                  <NewTabHint />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
