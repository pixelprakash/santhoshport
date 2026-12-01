import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Practice from './components/Practice.jsx'
import Films from './components/Films.jsx'
import { ArrowLink, Reveal, Section } from './components/ui.jsx'
import { about, approach, bchc, clients, education, gallery, profile, socials, stats } from './content.js'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="about" label="About me">
          <div className="about">
            <h2 className="title title--stacked">
              {profile.firstName} <span>{profile.lastName}</span>
            </h2>
            <div>
              <p className="lead">{about.lead}</p>
              <p className="muted">{about.body}</p>
              <ul className="chips">
                {about.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
              <ArrowLink href="#education">Education</ArrowLink>
            </div>
          </div>
        </Section>

        <Practice />

        <section className="band" aria-label="At a glance">
          <div className="wrap section__grid">
            <p className="label label--light">At a glance</p>
            <Reveal className="stats">
              {stats.map((stat) => (
                <div key={stat.value}>
                  <strong>{stat.value}</strong>
                  <p>{stat.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <Section id="projects" label="Worked with">
          <h2 className="statement">
            Documentary and media projects, both independent and institutional.
          </h2>
          <ul className="rows">
            {clients.map((client) => (
              <li key={client.name}>
                <h3>{client.name}</h3>
                <p>{client.work}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="bchc" label="Founder" tone="section--accent">
          <h2 className="title">
            Bheem Children <span>Happiness Centre</span>
          </h2>
          <blockquote>“{bchc.motto}”</blockquote>
          <div className="two-up">
            <p>{bchc.intro}</p>
            <p>{bchc.origin}</p>
          </div>
          <ul className="cards">
            {bchc.pillars.map((pillar) => (
              <li key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
          <ArrowLink href="#films">Watch the story</ArrowLink>
        </Section>

        <Films />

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

        <Section id="teaching" label="How I teach" tone="section--mist">
          <h2 className="statement">
            Visual learning grows from looking closely and making things, with tools people already have.
          </h2>
          <ol className="cards cards--four">
            {approach.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" label="Education">
          <ul className="rows">
            {education.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" label="Get in touch" tone="section--dark">
          <h2 className="title title--stacked">
            Collaborate <span>with me</span>
          </h2>
          <p className="contact__text">
            For documentary projects, research conversations, photography and filmmaking
            workshops, or to learn more about BCHC.
          </p>
          <div className="contact__links">
            {profile.email && (
              <ArrowLink href={`mailto:${profile.email}`} solid>
                {profile.email}
              </ArrowLink>
            )}
            {socials.map((social, index) => (
              <ArrowLink key={social.url} href={social.url} solid={index === 0 && !profile.email}>
                {social.label}
              </ArrowLink>
            ))}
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
