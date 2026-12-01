import { work } from '../content.js'
import { Section } from './ui.jsx'

export default function Work() {
  return (
    <Section id="work" label="What I do" tone="section--mist">
      <h2 className="title">
        My <span>work</span>
      </h2>
      <ul className="work">
        {work.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <div>
              <p>{item.body}</p>
              <ul className="chips" aria-label={`${item.title}: skills`}>
                {item.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
