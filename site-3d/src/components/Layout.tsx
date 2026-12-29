import { useEffect, useRef, useState, type RefObject } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CAREER_URL, CLASSIC, HEOCADEMY_URL, LOGO, WHATSAPP, categories, corporatePages, devicePage, longevityDevices } from '../content'
import { Footer } from './Sections'
import CookieConsent from './CookieConsent'
import { LogoNewYear, Snowfall } from './NewYear'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

// Smooth scrolling for the whole site; in-page "#anchor" links glide to their section.
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t: number) => lenis?.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a || !lenis) return
      e.preventDefault()
      lenis.scrollTo(a.getAttribute('href')!, { duration: 1.6 })
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

// Each route starts at the top behind a short curtain wipe, and scroll animations are re-measured.
function usePageChange(curtain: RefObject<HTMLDivElement | null>) {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    // force: the mobile menu stops Lenis while it is open, and a new page must still start at the top
    window.scrollTo(0, 0)
    lenis?.scrollTo(0, { immediate: true, force: true })
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    // a link with #section (e.g. a showroom device to its description) glides there once the curtain lifts
    const jump = hash
      ? window.setTimeout(() => {
          const el = document.getElementById(decodeURIComponent(hash.slice(1)))
          if (!el) return
          if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 })
          else el.scrollIntoView({ behavior: 'smooth' })
        }, 650)
      : 0
    if (first.current) {
      first.current = false
    } else if (curtain.current) {
      gsap.fromTo(curtain.current, { scaleY: 1, transformOrigin: '50% 0%' }, { scaleY: 0, duration: 0.9, ease: 'expo.inOut' })
    }
    return () => {
      window.clearTimeout(id)
      window.clearTimeout(jump)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, curtain])
}

// Fixed in the bottom right corner of every page, hopping to be noticed
function WhatsAppButton() {
  return (
    <a className="wa-float" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp’tan yazın">
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  )
}

// Above the WhatsApp button on every page; shrinks to its icon once the page is scrolled
function CareerButton() {
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 240)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a className={`career-float ${small ? 'is-small' : ''}`} href={CAREER_URL} target="_blank" rel="noreferrer" aria-label="Kariyer: açık pozisyonlar (Kariyer.net)">
      <span className="career-label">Kariyer</span>
      <svg viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="7.5" width="18" height="12" rx="2.2" />
        <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5c5.5 2.700 12.5 2.700 18 0M12 13.200v2" />
      </svg>
    </a>
  )
}

function Nav() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        el.classList.toggle('is-scrolled', self.scroll() > 80)
        el.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 600)
      },
    })
    return () => st.kill()
  }, [])

  // a chosen link closes its dropdown (and gives up focus, which Windows browsers keep on the link);
  // the dropdown opens again the next time the pointer comes back
  const closeDrop = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a')
    if (!a) return
    e.currentTarget.classList.add('is-closed')
    a.blur()
  }
  const reopenDrop = (e: React.MouseEvent<HTMLDivElement>) => e.currentTarget.classList.remove('is-closed')

  return (
    <>
      <header ref={ref} className="nav">
        <Link to="/" className="nav-logo" aria-label="Slimwell Group ana sayfa">
          <img src={LOGO} alt="Slimwell Group" />
          <LogoNewYear />
        </Link>
        <nav className="nav-links" aria-label="Ana menü">
          <div className="nav-item" onClick={closeDrop} onMouseLeave={reopenDrop}>
            <NavLink to="/cihazlar">Cihazlar</NavLink>
            <div className="nav-drop">
              <Link to="/cihazlar">Tüm cihazlar</Link>
              {categories.map(c => (
                <Link key={c.slug} to={`/cihazlar?kategori=${c.slug}`}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="nav-item" onClick={closeDrop} onMouseLeave={reopenDrop}>
            <NavLink to="/longevity" className="nav-academy nav-red">
              <span className="nav-academy-dot" aria-hidden />
              Longevity
            </NavLink>
            <div className="nav-drop">
              <Link to="/longevity">Tüm seri</Link>
              {longevityDevices.map(d => (
                <Link key={d.slug} to={devicePage(d)}>
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/markalar">Markalar</NavLink>
          <div className="nav-item" onClick={closeDrop} onMouseLeave={reopenDrop}>
            <NavLink to="/hakkimizda" className={() => (corporatePages.some(p => p.to === pathname) ? 'active' : '')}>
              Kurumsal
            </NavLink>
            <div className="nav-drop">
              {corporatePages.map(p => (
                <Link key={p.to} to={p.to}>
                  {p.label}
                </Link>
              ))}
              <a href={CAREER_URL} target="_blank" rel="noreferrer">
                Kariyer
              </a>
            </div>
          </div>
          <a href={HEOCADEMY_URL} target="_blank" rel="noreferrer" className="nav-academy">
            <span className="nav-academy-dot" aria-hidden />
            Heocademy
          </a>
          <NavLink to="/iletisim">İletişim</NavLink>
        </nav>
        <div className="nav-actions">
          <a className="btn glass nav-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
            Bilgi al <span>↗</span>
          </a>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-inner">
          <Link to="/">Ana sayfa</Link>
          <Link to="/cihazlar">Cihazlar</Link>
          <Link to="/longevity">Longevity</Link>
          <Link to="/markalar">Markalar</Link>
          <span className="mobile-label">Kurumsal</span>
          {corporatePages.map(p => (
            <Link key={p.to} to={p.to} className="small">
              {p.label}
            </Link>
          ))}
          <a href={CAREER_URL} target="_blank" rel="noreferrer" className="small">
            Kariyer
          </a>
          <a href={HEOCADEMY_URL} target="_blank" rel="noreferrer">
            Heocademy
          </a>
          <Link to="/iletisim">İletişim</Link>
          <a className="btn light" href={WHATSAPP} target="_blank" rel="noreferrer">
            WhatsApp’tan yazın <span>↗</span>
          </a>
          {!import.meta.env.VITE_LIVE && (
            <a className="mobile-classic" href={CLASSIC}>
              Klasik siteye geç
            </a>
          )}
        </div>
      </div>
    </>
  )
}

// The site changes pages without reloading, so the tags loaded by consent.ts only see the first page.
// Each later page change is reported here: Meta Pixel PageView, and a dataLayer event for GTM
// (GA4 itself also counts these through its "page changes based on browser history" setting).
type Tracking = { fbq?: (...args: unknown[]) => void; dataLayer?: unknown[] }
function usePageTracking() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const w = window as unknown as Tracking
    w.fbq?.('track', 'PageView')
    w.dataLayer?.push({ event: 'virtual_page_view', page_path: pathname, page_location: location.href })
  }, [pathname])
}

export default function Layout() {
  const curtain = useRef<HTMLDivElement>(null)
  useSmoothScroll()
  usePageChange(curtain)
  usePageTracking()
  return (
    <>
      <div className="grain" aria-hidden />
      <div className="curtain" ref={curtain} aria-hidden />
      <Snowfall />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CareerButton />
      <WhatsAppButton />
      <CookieConsent />
    </>
  )
}
