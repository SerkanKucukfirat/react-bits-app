import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'
import { cutoutOf, devicePage, longevityDevices, type Device } from '../content'

type Info = NonNullable<Device['longevity']>

// What happens during a session, in three columns; used here and on each device's own page
export function SessionSteps({ info }: { info: Info }) {
  return (
    <div className="lon-steps">
      {info.steps.map(s => (
        <div key={s.title} className="lon-step reveal">
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  )
}

export default function LongevityPage() {
  const page = useRef<HTMLDivElement>(null)
  useReveal(page)
  return (
    <div ref={page}>
      <PageHero eyebrow="Slimwell Group" title="Longevity serisi" text="Beş cihaz, tek bir yenilenme yolculuğu." className="lon-hero">
        <nav className="lon-line ph-fade" aria-label="Serideki cihazlar">
          {longevityDevices.map(d => (
            <a key={d.slug} href={`#${d.slug}`}>
              <img src={cutoutOf(d)} alt="" />
              <strong>{d.name}</strong>
            </a>
          ))}
        </nav>
      </PageHero>
      {longevityDevices.map(d => {
        const info = d.longevity!
        return (
          <section key={d.slug} id={d.slug} className="lon-row">
            <div className="wrap">
              <div className="lon-top">
                <Link className="lon-media reveal" to={devicePage(d)} aria-label={`${d.name} sayfasını aç`}>
                  <img src={cutoutOf(d)} alt={d.name} loading="lazy" />
                </Link>
                <div className="lon-copy reveal">
                  <h2>{d.name}</h2>
                  <p className="lon-kind">{info.kind}</p>
                  <p className="lon-tag">{info.tagline}</p>
                  <p className="dd-session">
                    <span>Seans süresi</span>
                    <strong>{info.session}</strong>
                  </p>
                  <Link className="btn light" to={devicePage(d)}>
                    Cihazı incele <span>↗</span>
                  </Link>
                </div>
              </div>
              <SessionSteps info={info} />
            </div>
          </section>
        )
      })}
    </div>
  )
}
