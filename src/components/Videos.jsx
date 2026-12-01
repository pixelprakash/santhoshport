import { useState } from 'react'
import { videoGroups } from '../content.js'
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
          referrerPolicy="strict-origin-when-cross-origin"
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

export default function Videos() {
  const [selected, setSelected] = useState(0)
  const group = videoGroups[selected]

  return (
    <Section id="videos" label="Videos">
      <h2 className="title">
        On <span>screen</span>
      </h2>

      <div className="filters" role="group" aria-label="Filter videos">
        {videoGroups.map((item, index) => (
          <button key={item.title} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {item.title} <span>{item.videos.length}</span>
          </button>
        ))}
      </div>

      <div className={`video-grid${group.featured ? ' video-grid--featured' : ''}`}>
        {group.videos.map((video) => (
          <article key={video.id}>
            <Video id={video.id} title={video.title} />
            <p className="video__meta">
              {video.source} · {video.date}
            </p>
            <h3>{video.title}</h3>
            {video.original && <p className="original" lang="te">{video.original}</p>}
            {video.note && <p className="video__note">{video.note}</p>}
          </article>
        ))}
      </div>
    </Section>
  )
}
