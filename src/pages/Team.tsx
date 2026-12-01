import { Fragment, useState } from 'react'
import { ArrowUpRightIcon } from '../components/Icons'
import { Label, PageHead, SectionHead } from '../components/Section'
import { ADVISORS, MEMBERS, PARTNERS, RECOGNITION, SOLUTIONS, TEAM } from '../data/content'
import type { TeamMember } from '../data/content'
import { PARTNERS_PAGE, PARTNER_NOTES, RESOURCES_PAGE, TEAM_NOTES, TEAM_PAGE } from '../data/site'
import { useT } from '../lib/lang'

type Stat = { value: number; label: string; href?: string }

const STATS: Stat[] = [
  { value: TEAM.length, label: 'Co-founders' },
  { value: SOLUTIONS.length, label: 'Solutions', href: '#/product/climate-tech' },
  { value: RECOGNITION.reduce((count, group) => count + group.items.length, 0), label: 'Prizes', href: '#/blog' },
  { value: PARTNERS.length, label: 'Partner institutions', href: '#/team/partners' },
  { value: ADVISORS.length, label: 'Advisors' },
  { value: PARTNERS.filter((partner) => partner.type === 'Academic').length, label: 'Partner universities', href: '#/team/partners' },
]

function StatCell({ stat, wide }: { stat: Stat; wide?: boolean }) {
  const t = useT()
  const body = (
    <>
      <span className="bento__value">{String(stat.value).padStart(2, '0')}</span>
      <span className="bento__foot">
        <span className="bento__label">{t(stat.label)}</span>
        {stat.href && (
          <span className="bento__icon">
            <ArrowUpRightIcon />
          </span>
        )}
      </span>
    </>
  )
  return (
    <li className={`bento__cell bento__stat${wide ? ' bento__cell--wide' : ''}`} data-reveal>
      {stat.href ? (
        <a className="bento__fill" href={stat.href}>
          {body}
        </a>
      ) : (
        <div className="bento__fill">{body}</div>
      )}
    </li>
  )
}

function PersonCell({ member }: { member: TeamMember }) {
  return (
    <li className="bento__cell bento__person" data-reveal>
      <a className="bento__fill" href={`#/team/${member.slug}`}>
        {member.photo && <img src={member.photo} alt={`Portrait of ${member.name}`} loading="lazy" />}
        <span className="bento__caption">
          <span className="bento__name">{member.name}</span>
          <span className="bento__role">{member.role}</span>
        </span>
      </a>
    </li>
  )
}

function RingsCell() {
  return (
    <li className="bento__cell bento__deco" aria-hidden="true">
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
        {[18, 36, 54, 72, 90, 108, 126].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} />
        ))}
        <rect x="58" y="58" width="84" height="84" transform="rotate(45 100 100)" />
      </svg>
    </li>
  )
}

/**
 * Zigzag grid: four square columns, one portrait per row alternating between the third and
 * second column. Even rows: wide stat, portrait, stat. Odd rows: rings, portrait, wide note.
 */
function FounderGrid() {
  const t = useT()
  return (
    <ul className="bento scope-dark">
      {TEAM.map((member, row) => {
        if (row % 2 === 0) {
          return (
            <Fragment key={member.slug}>
              {STATS[row] && <StatCell stat={STATS[row]} wide />}
              <PersonCell member={member} />
              {STATS[row + 1] && <StatCell stat={STATS[row + 1]} />}
            </Fragment>
          )
        }
        const note = TEAM_NOTES[(row - 1) / 2]
        return (
          <Fragment key={member.slug}>
            <RingsCell />
            <PersonCell member={member} />
            {note && (
              <li className="bento__cell bento__cell--wide bento__note" data-reveal>
                <h2 className="bento__title">{t(note.title)}</h2>
                <p className="bento__meta">{t(note.meta)}</p>
                <p className="bento__text">{t(note.text)}</p>
              </li>
            )}
          </Fragment>
        )
      })}
    </ul>
  )
}

export function CoFounders() {
  return (
    <>
      <PageHead label={TEAM_PAGE.label} title={TEAM_PAGE.title} lead={TEAM_PAGE.lead} />
      <section className="section section--tight">
        <div className="container">
          <FounderGrid />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead label="Advisors" title="Mentors and experts who guide our work." />
          <ul className="advisors">
            {ADVISORS.map((advisor) => (
              <li key={advisor.name} className="advisor" data-reveal>
                <span className="advisor__role">{advisor.role}</span>
                <span className="advisor__name">{advisor.name}</span>
                <span className="advisor__org">{advisor.affiliation}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead label="Members" title="Students and collaborators building with us." />
          {MEMBERS.length ? (
            <ul className="advisors">
              {MEMBERS.map((member) => (
                <li key={member.slug} className="advisor">
                  <span className="advisor__role">{member.role}</span>
                  <span className="advisor__name">{member.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="callout">
              <p>Members will be listed here soon.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function PartnersPage() {
  const t = useT()
  const groups = ['Academic', 'Corporate', 'Accelerator']
  return (
    <>
      <PageHead label={PARTNERS_PAGE.label} title={PARTNERS_PAGE.title} lead={PARTNERS_PAGE.lead} />
      <section className="section section--tight">
        <div className="container">
          {groups.map((group) => (
            <div key={group} className="partnergroup">
              <h2 className="partnergroup__title">{group}</h2>
              <ul className="partners">
                {PARTNERS.filter((partner) => partner.type === group).map((partner) => (
                  <li key={partner.name} className="partner" data-reveal>
                    <div className="partner__logo">{partner.logo && <img src={partner.logo} alt="" loading="lazy" />}</div>
                    <h3>{partner.name}</h3>
                    <p>{PARTNER_NOTES[partner.name]}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="container closing-wrap">
        <div className="closing scope-dark">
          <Label>Partnerships</Label>
          <h2 className="closing__title">Become a partner.</h2>
          <p>Offer a testbed, a lab, a stage or funding, and help us put AI where it is needed.</p>
          <a className="btn btn--accent" href="#/contact">
            {t('Get in touch')}
          </a>
        </div>
      </section>
    </>
  )
}

export function Resources() {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(RESOURCES_PAGE.boilerplate)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <>
      <PageHead label={RESOURCES_PAGE.label} title={RESOURCES_PAGE.title} lead={RESOURCES_PAGE.lead} />
      <section className="section section--tight">
        <div className="container resources">
          <div data-reveal>
            <SectionHead label="About" title="Boilerplate" />
            <p className="resources__text">{RESOURCES_PAGE.boilerplate}</p>
            <button type="button" className="btn btn--outline btn--sm" onClick={copy}>
              {copied ? 'Copied' : 'Copy text'}
            </button>
          </div>
          <dl className="facts" data-reveal>
            {RESOURCES_PAGE.facts.map((fact) => (
              <div key={fact.k}>
                <dt>{fact.k}</dt>
                <dd>{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead label="Brand assets" title="Logos" />
          <ul className="assets">
            {RESOURCES_PAGE.assets.map((asset) => (
              <li key={asset.file} className={`asset${asset.file.includes('dark') ? ' asset--dark' : ''}`} data-reveal>
                <div className="asset__preview">
                  <img src={asset.file} alt="" />
                </div>
                <div className="asset__meta">
                  <strong>{asset.name}</strong>
                  <span>{asset.note}</span>
                  <a href={asset.file} download>
                    Download SVG
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="resources__note">Please keep clear space around the logo, do not recolour or distort it. See the brand section of the <a href="#/legal/terms">{t('Terms of Use')}</a>.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead label="Coverage" title="In the press" />
          <ul className="coverage">
            {RESOURCES_PAGE.coverage.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  <span className="coverage__src">{item.source}</span>
                  <span className="coverage__title">{item.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="callout">
            <Label>Reports</Label>
            <p>Impact reports and public datasets will appear here. Press enquiries: <a href="mailto:odylytics@gmail.com">odylytics@gmail.com</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
