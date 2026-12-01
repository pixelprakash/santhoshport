import { profile } from '../content.js'
import { ArrowLink } from './ui.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <p className="label label--light">Welcome</p>
        <h1>{profile.headline}</h1>
        <ul className="hero__roles">
          {profile.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <ArrowLink href="#practice">What I do</ArrowLink>
      </div>

      <figure className="hero__portrait">
        <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="500" height="688" />
        {/* Camera viewfinder corners */}
        <span className="viewfinder" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
        <figcaption>
          {profile.name} · PhD scholar, IIT Hyderabad
        </figcaption>
      </figure>
    </section>
  )
}
