import type { ReactNode } from 'react'
import { ArrowUpRightIcon } from '../components/Icons'
import { Label } from '../components/Section'
import { TEAM } from '../data/content'
import type { ProfileLinkLabel, ProfileRow } from '../data/content'
import { useT } from '../lib/lang'
import { NotFound } from './NotFound'

const LINK_ORDER: ProfileLinkLabel[] = ['LinkedIn', 'GitHub', 'Portfolio', 'Facebook', 'Email']

function Section({ title, children }: { title: string; children: ReactNode }) {
  const t = useT()
  return (
    <section className="member__sec">
      <h2 className="member__h">{t(title)}</h2>
      {children}
    </section>
  )
}

function Rows({ rows }: { rows: ProfileRow[] }) {
  return (
    <ul className="member__rows">
      {rows.map((row) => (
        <li key={`${row.title}-${row.org}`}>
          <strong>{row.title}</strong>
          <span>{row.org}</span>
          {row.note && <span className="member__note">{row.note}</span>}
        </li>
      ))}
    </ul>
  )
}

/** One member's page: the same four sections, in the same order, for everyone. */
export function TeamProfile({ slug }: { slug: string }) {
  const t = useT()
  const index = TEAM.findIndex((item) => item.slug === slug)
  if (index < 0) return <NotFound />
  const member = TEAM[index]
  const previous = TEAM[(index - 1 + TEAM.length) % TEAM.length]
  const next = TEAM[(index + 1) % TEAM.length]

  return (
    <section className="section section--tight">
      <div className="container">
        <a className="link-arrow link-arrow--back member__back" href="#/team/co-founders">
          <span aria-hidden="true">←</span> {t('All co-founders')}
        </a>

        <div className="member">
          <aside className="member__side">
            <div className="member__photo">{member.photo && <img src={member.photo} alt={`Portrait of ${member.name}`} />}</div>
            <ul className="member__links" aria-label="Links">
              {LINK_ORDER.map((label) => {
                const href = member.links[label]
                return (
                  href && (
                    <li key={label}>
                      <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                        {label}
                        <ArrowUpRightIcon />
                      </a>
                    </li>
                  )
                )
              })}
            </ul>
          </aside>

          <div>
            <header className="member__head">
              <Label>{member.role}</Label>
              <h1 className="member__name">{member.name}</h1>
              <p className="member__bio">{member.bio}</p>
            </header>
            <Section title="About">
              <p className="member__about">{member.about}</p>
            </Section>
            <Section title="Focus">
              <ul className="member__rows member__rows--focus">
                {member.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Section>
            <Section title="Background">
              <Rows rows={member.background} />
            </Section>
            <Section title="Highlights">
              <Rows rows={member.highlights} />
            </Section>
          </div>
        </div>

        <nav className="member__nav" aria-label="Co-founder profiles">
          <a href={`#/team/${previous.slug}`} rel="prev">
            <span>{previous.role}</span>
            <strong>
              <span aria-hidden="true">←</span> {previous.name}
            </strong>
          </a>
          <a href={`#/team/${next.slug}`} rel="next">
            <span>{next.role}</span>
            <strong>
              {next.name} <span aria-hidden="true">→</span>
            </strong>
          </a>
        </nav>
      </div>
    </section>
  )
}
