import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Videos from './components/Videos.jsx'
import Press from './components/Press.jsx'
import { ArrowLink, NewTabHint, Section, externalProps } from './components/ui.jsx'
import { about, bchc, education, gallery, profile, socials } from './content.js'

export default function App() {
  const [primary, ...others] = socials

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />

        <Section id="about" label="About me">
          <h2 className="statement">{about.heading}</h2>
          <div className="about">
            <div>
              <p className="lead">{about.lead}</p>
              <p className="muted">{about.body}</p>
            </div>
            <div>
              <h3 className="about__subhead">Education</h3>
              <ul className="education">
                {education.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.place}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Work />

        <Section id="bchc" label="Founder" tone="section--accent">
          <h2 className="title">
            Bheem Children <span>Happiness Centre</span>
          </h2>
          <blockquote>“{bchc.motto}”</blockquote>
          <div className="two-up">
            <p>{bchc.intro}</p>
            <p>{bchc.origin}</p>
          </div>
          <div className="figures">
            <dl>
              {bchc.figures.map((figure) => (
                <div key={figure.label}>
                  <dt>{figure.label}</dt>
                  <dd>{figure.value}</dd>
                </div>
              ))}
            </dl>
            <a href={bchc.figuresSource.url} {...externalProps}>
              {bchc.figuresSource.label} ↗
              <NewTabHint />
            </a>
          </div>
          <ul className="cards">
            {bchc.pillars.map((pillar) => (
              <li key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
          <ArrowLink href="#videos">Watch the story</ArrowLink>
        </Section>

        <Videos />

        <Press />

        {gallery.length > 0 && (
          <Section id="gallery" label="Gallery">
            <div className="gallery">
              {gallery.map((photo) => (
                <figure key={photo.src}>
                  <img src={`${import.meta.env.BASE_URL}${photo.src}`} alt={photo.alt} loading="lazy" />
                  {photo.caption && <figcaption>{photo.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </Section>
        )}

        <Section id="contact" label="Get in touch" tone="section--dark">
          <h2 className="title title--stacked">
            Collaborate <span>with me</span>
          </h2>
          <p className="contact__text">
            For documentary projects, research conversations, photography and filmmaking
            workshops, or BCHC. Tell me what you have in mind, with dates and location.
          </p>
          <div className="contact__links">
            {profile.email ? (
              <ArrowLink href={`mailto:${profile.email}`} solid>Email me</ArrowLink>
            ) : (
              <ArrowLink href={primary.url} solid>Message me on LinkedIn</ArrowLink>
            )}
          </div>
          <div>
            <h3 className="contact__subhead">Follow the work</h3>
            <div className="contact__links">
              {(profile.email ? socials : others).map((social) => (
                <ArrowLink key={social.url} href={social.url}>{social.label}</ArrowLink>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="wrap footer__row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
