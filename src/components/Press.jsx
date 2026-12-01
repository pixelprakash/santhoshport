import { useState } from 'react'
import { press } from '../content.js'
import { NewTabHint, Section, externalProps } from './ui.jsx'

const PREVIEW_COUNT = 4

export default function Press() {
  const [expanded, setExpanded] = useState(false)
  const items = expanded ? press : press.slice(0, PREVIEW_COUNT)

  const toggle = () => {
    // Collapsing removes rows above the button, so bring the section back into view.
    if (expanded) document.getElementById('press').scrollIntoView()
    setExpanded(!expanded)
  }

  return (
    <Section id="press" label="Press" tone="section--mist">
      <h2 className="title">
        In the <span>news</span>
      </h2>
      <ul id="press-list" className="press">
        {items.map((item) => (
          <li key={item.url}>
            <a href={item.url} {...externalProps}>
              <div className="press__source">
                <strong>{item.outlet}</strong>
                <span>
                  {item.date}
                  {item.lang === 'te' && ' · In Telugu'}
                </span>
              </div>
              <div>
                {/* English leads so the list can be scanned; the published headline follows. */}
                <h3>{item.translation ?? item.title}</h3>
                {item.translation && <p className="original" lang="te">{item.title}</p>}
                <p>{item.summary}</p>
                <NewTabHint />
              </div>
              <span className="press__arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="more" aria-expanded={expanded} aria-controls="press-list" onClick={toggle}>
        {expanded ? 'Show fewer stories' : `Show all ${press.length} stories`}
      </button>
    </Section>
  )
}
