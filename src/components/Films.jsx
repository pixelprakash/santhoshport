import { useState } from 'react'
import { films } from '../content.js'
import { Section } from './ui.jsx'

// Shows a thumbnail and loads the YouTube player only after a click.
function Video({ id, title }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button type="button" className="video" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="video__play" aria-hidden="true">▶</span>
    </button>
  )
}

export default function Films() {
  return (
    <Section id="films" label="Films">
      <h2 className="title">
        On <span>screen</span>
      </h2>
      <div className="films">
        {films.map((film) => (
          <article key={film.id}>
            <Video id={film.id} title={film.title} />
            <p className="films__kicker">{film.kicker}</p>
            <h3>{film.title}</h3>
            <p>{film.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
