import { useState } from 'react'
import { practice } from '../content.js'
import { Section } from './ui.jsx'

export default function Practice() {
  const [activeId, setActiveId] = useState(practice[0].id)
  const active = practice.find((item) => item.id === activeId)

  // Arrow keys move between tabs.
  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const index = practice.findIndex((item) => item.id === activeId)
    const next = practice[(index + step + practice.length) % practice.length]
    setActiveId(next.id)
    document.getElementById(`tab-${next.id}`).focus()
  }

  return (
    <Section id="practice" label="What I do" tone="section--mist">
      <div className="practice">
        <div className="practice__tabs" role="tablist" aria-label="Areas of work" onKeyDown={onKeyDown}>
          {practice.map((item, index) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              aria-controls="practice-panel"
              tabIndex={item.id === activeId ? 0 : -1}
              onClick={() => setActiveId(item.id)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.title}
            </button>
          ))}
        </div>

        <div
          key={active.id}
          id="practice-panel"
          className="practice__panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
        >
          <h2>{active.statement}</h2>
          <p>{active.body}</p>
          <ul className="chips">
            {active.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
