import { useEffect, useRef, useState } from 'react'
import { inject } from '@vercel/analytics'
import { Modal } from '../components/Modal'
import { analyticsAllowed, saveConsent, useConsent } from '../lib/consent'
import { useT } from '../lib/lang'

let injected = false

/** First-visit banner plus a settings dialog; analytics load only after an explicit yes. */
export function Consent() {
  const consent = useConsent()
  const t = useT()
  const [settings, setSettings] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (consent?.analytics && !injected) {
      injected = true
      // Checked again for every visit, so taking the permission back works at once.
      inject({ beforeSend: (event) => (analyticsAllowed() ? event : null) })
    }
  }, [consent])

  useEffect(() => {
    const open = () => {
      opener.current = document.activeElement as HTMLElement
      setAnalytics(Boolean(consent?.analytics))
      setSettings(true)
    }
    window.addEventListener('odylytics:consent-settings', open)
    return () => window.removeEventListener('odylytics:consent-settings', open)
  }, [consent])

  const decide = (value: boolean) => {
    saveConsent(value)
    setSettings(false)
  }

  return (
    <>
      {!consent && !settings && (
        <aside className="consent" role="region" aria-label="Cookie preferences">
          <p className="consent__title">{t('Your privacy')}</p>
          <p className="consent__text">
            {t('We keep your theme, language and motion choices on your device. If you agree, we also count page visits with Vercel Analytics, without cookies. Read the')} <a href="#/legal/cookies">{t('Cookie Policy')}</a>.
          </p>
          <div className="consent__actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={() => decide(true)}>
              {t('Accept all')}
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => decide(false)}>
              {t('Reject non-essential')}
            </button>
            <button
              type="button"
              className="btn btn--text btn--sm"
              onClick={() => {
                setAnalytics(false)
                setSettings(true)
              }}
            >
              {t('Customise')}
            </button>
          </div>
        </aside>
      )}

      <Modal open={settings} onClose={() => setSettings(false)} labelledBy="consent-title">
        <div className="consent-dialog">
          <h2 id="consent-title" className="h3">
            {t('Cookie settings')}
          </h2>
          <p>{t('Choose what this site may store or measure. You can change this at any time from the footer.')}</p>
          <ul className="consent-dialog__list">
            <li>
              <div>
                <strong>{t('Strictly necessary')}</strong>
                <span>{t('Remembers your theme, language, motion and cookie choices, and member sign-in. Stays on your device.')}</span>
              </div>
              <span className="switch is-on is-locked" aria-label={t('Always on')} />
            </li>
            <li>
              <div>
                <strong>{t('Analytics')}</strong>
                <span>{t('Vercel Analytics counts which pages are read, from which country and on which kind of device. No cookies, no advertising.')}</span>
              </div>
              <button type="button" role="switch" aria-checked={analytics} aria-label={t('Analytics')} className={`switch${analytics ? ' is-on' : ''}`} onClick={() => setAnalytics((value) => !value)} />
            </li>
            <li>
              <div>
                <strong>{t('Marketing')}</strong>
                <span>{t('We do not use marketing or advertising cookies.')}</span>
              </div>
              <span className="switch is-locked" aria-label={t('Not used')} />
            </li>
          </ul>
          <div className="consent-dialog__actions">
            <button type="button" className="btn btn--primary" onClick={() => decide(analytics)}>
              {t('Save choices')}
            </button>
            <button type="button" className="btn btn--outline" onClick={() => decide(true)}>
              {t('Accept all')}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}
