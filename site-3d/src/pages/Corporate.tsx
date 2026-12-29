import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { openCookieSettings } from '../consent'
import { cookieGroups } from '../cookies'
import RequestForm, { type Field } from '../components/RequestForm'
import { tilt, untilt, useReveal } from '../components/useReveal'
import {
  ABOUT_PAGE,
  ADDRESS,
  BUILDING_IMAGE,
  CERTIFICATES_IMAGE,
  CERTIFICATE_STRIP,
  EMAIL,
  FACEBOOK_URL,
  ISO_LOGO,
  MAP_EMBED,
  PARTNERS_VIDEO,
  PHONE,
  PHONE_HREF,
  WHATSAPP,
  brands,
  categories,
  corporatePages,
  fairs,
  faqs,
  privacySections,
  stats,
  imgProps,
} from '../content'

const CRUMB = [{ to: '/hakkimizda', label: 'Kurumsal' }]

// Sub-navigation shared by the corporate pages
export function CorporateNav() {
  return (
    <nav className="subnav" aria-label="Kurumsal">
      <div className="subnav-track">
        {corporatePages.map(p => (
          <NavLink key={p.to} to={p.to}>
            {p.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obj = { v: 0 }
    const tw = gsap.to(obj, {
      v: to,
      duration: 2.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('tr-TR') + suffix),
    })
    return () => {
      tw.scrollTrigger?.kill()
      tw.kill()
    }
  }, [to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export function BrandsPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  const tags: Record<string, string> = {
    Playskin: 'Kore cam cilt protokolü',
    Casmara: 'Profesyonel yüz bakımı',
    WishPro: 'Manyetik infüzyon teknolojisi',
    'Protocol Stria': '“Çatlakta Devrim”',
    'Ericson Laboratoire': 'Paris’ten ileri bakım',
  }
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Markalar"
        title="Dünya markaları, tek çatı"
        text="Özgün AR-GE markalarımız ve Türkiye distribütörlüğünü üstlendiğimiz estetik kozmetiğin küresel liderleri."
        crumbs={[{ to: '/markalar', label: 'Markalar' }]}
      />
      <section className="brand-stack wrap">
        {brands.map((b, i) => (
          <a key={b.name} href={b.url} target="_blank" rel="noreferrer" className="brand-row reveal" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="brand-row-inner">
              <img {...imgProps(b.image, '(max-width: 760px) 94vw, min(1242px, 92vw)')} alt={b.name} loading={i < 2 ? 'eager' : 'lazy'} />
              <div className="brand-row-caption">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{b.name}</strong>
                <em>{tags[b.name]}</em>
                <i>Siteyi ziyaret et ↗</i>
              </div>
            </div>
          </a>
        ))}
      </section>
    </div>
  )
}

export function AboutPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  const [intro, ...rest] = ABOUT_PAGE
  return (
    <div ref={ref}>
      <PageHero eyebrow="Kurumsal" title="Hakkımızda" text="2015’ten bu yana “İncelmede Devrim” vizyonuyla." crumbs={CRUMB} />
      <CorporateNav />
      <section className="wrap prose-lg">
        <p className="reveal">{intro}</p>
      </section>
      <section className="wrap stat-row">
        {stats.map(s => (
          <div key={s.label} className="stat reveal">
            <strong>
              <Counter to={s.value} suffix={s.suffix} />
            </strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>
      <section className="wrap split">
        <div className="prose">
          {rest.map(p => (
            <p key={p.slice(0, 30)} className="reveal">
              {p}
            </p>
          ))}
        </div>
        <div className="building reveal" onPointerMove={tilt} onPointerLeave={untilt}>
          <div className="building-inner">
            <img src={BUILDING_IMAGE} alt="Slimwell Group genel merkezi" loading="lazy" />
          </div>
        </div>
      </section>
    </div>
  )
}

export function PartnersPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Kurumsal"
        title="İş Ortaklarımız"
        text="Türkiye’nin 81 ilinde güzellik merkezleri, klinikler ve spalarla birlikte büyüyoruz."
        crumbs={CRUMB}
      />
      <CorporateNav />
      <section className="wrap">
        <div className="video-frame reveal">
          <video src={PARTNERS_VIDEO} autoPlay muted loop playsInline />
        </div>
      </section>
      <section className="wrap stat-row two">
        <div className="stat reveal">
          <strong>
            <Counter to={9000} suffix="+" />
          </strong>
          <span>İş ortağı</span>
        </div>
        <div className="stat reveal">
          <strong>
            <Counter to={81} />
          </strong>
          <span>İlde hizmet</span>
        </div>
      </section>
      <section className="wrap callout reveal">
        <h2>
          Siz de <span className="grad">iş ortağımız</span> olun.
        </h2>
        <p>Güzellik merkezi, klinik veya spa işletiyorsanız ekibimizle iletişime geçin.</p>
        <a className="btn light" href={WHATSAPP} target="_blank" rel="noreferrer">
          WhatsApp’tan yazın <span>↗</span>
        </a>
      </section>
    </div>
  )
}

export function FairsPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.timeline-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref}>
      <PageHero eyebrow="Kurumsal" title="Fuarlarımız" text="Sektörün buluştuğu fuar ve kongrelerde yeni teknolojilerimizi tanıtıyoruz." crumbs={CRUMB} />
      <CorporateNav />
      <section className="wrap timeline">
        <div className="timeline-line" />
        {fairs.map((f, i) => (
          <article key={f.title + f.date} className={`tl-item reveal ${i % 2 ? 'right' : 'left'}`}>
            <span className="tl-dot" />
            <div className="tl-card">
              <span className="tl-date">{f.date}</span>
              <h3>{f.title}</h3>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

export function CertificatesPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Kurumsal" title="Sertifika ve Belgelerimiz" text="Kalite ve güvenliği belgelerle taahhüt ediyoruz." crumbs={CRUMB} />
      <CorporateNav />
      <section className="wrap cert-grid">
        {[
          { src: CERTIFICATES_IMAGE, alt: 'Sertifikalar' },
          { src: CERTIFICATE_STRIP, alt: 'Kalite ödülleri' },
          { src: ISO_LOGO, alt: 'ISO 9001 belgesi' },
        ].map(c => (
          <div key={c.alt} className="cert reveal" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="cert-inner">
              <img src={c.src} alt={c.alt} loading="lazy" />
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

export function FaqPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  const [open, setOpen] = useState(0)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Kurumsal" title="Sık Sorulan Sorular" text="Cihazlarımız, eğitimlerimiz ve hizmetlerimiz hakkında merak edilenler." crumbs={CRUMB} />
      <CorporateNav />
      <section className="wrap faq">
        {faqs.map((f, i) => (
          <div key={f.q} className={`faq-item reveal ${open === i ? 'is-open' : ''}`}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{f.q}</span>
              <i aria-hidden>+</i>
            </button>
            <div className="faq-a">
              <p>{f.a}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

export function CookiePage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Kurumsal" title="Çerez Aydınlatma Metni" text="Bu sitede hangi çerezlerin, neden kullanıldığı ve tercihinizi nasıl değiştireceğiniz." crumbs={CRUMB} />
      <section className="wrap legal">
        <article className="reveal">
          <h2>Veri sorumlusu</h2>
          <p>
            Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) m. 10 uyarınca veri sorumlusu sıfatıyla Slimwell Group tarafından hazırlanmıştır. Bu sitede hangi çerezlerin, hangi amaçla ve ne kadar süreyle kullanıldığını anlatır.
          </p>
        </article>
        <article className="reveal">
          <h2>Çerez nedir?</h2>
          <p>
            Çerez, sitenin tarayıcınıza kaydettiği küçük bir bilgi dosyasıdır. Birinci taraf çerezleri bu sitenin adresi, üçüncü taraf çerezleri başka bir adres yerleştirir. Tarayıcınızın yerel depolama alanında tutulan benzer kayıtlar da bu metnin kapsamındadır.
          </p>
        </article>
        <article className="reveal">
          <h2>Tercihiniz nasıl çalışır?</h2>
          <p>
            Zorunlu olan dışındaki çerezler siz izin verene kadar çalışmaz. Analiz ve reklam için ayrı ayrı izin verebilirsiniz. İzin vermemeniz siteyi kullanmanızı etkilemez.
          </p>
          <p>
            Tercihinizi istediğiniz an değiştirebilir veya izninizi geri alabilirsiniz:{' '}
            <button type="button" className="ck-foot ck-inline" onClick={openCookieSettings}>
              Çerez ayarlarını aç
            </button>
            . İzni geri aldığınızda bu sitenin yerleştirdiği analiz ve reklam çerezleri silinir. Üçüncü taraf çerezlerini tarayıcınızın ayarlarından silebilirsiniz. Tercihiniz 180 gün sonra yeniden sorulur.
          </p>
        </article>
        <article className="reveal">
          <h2>Kullandığımız çerezler</h2>
          {cookieGroups.map(g => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.basis}</p>
              <div className="ck-table" tabIndex={0} role="region" aria-label={`${g.title} çerezleri`} data-lenis-prevent-horizontal>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Çerez</th>
                      <th scope="col">Amacı</th>
                      <th scope="col">Taraf</th>
                      <th scope="col">Süresi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.rows.map(r => (
                      <tr key={r.name}>
                        <th scope="row">{r.name}</th>
                        <td>{r.purpose}</td>
                        <td>{r.party}</td>
                        <td>{r.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p>
            Ahrefs Web Analytics çerez yerleştirmez; analiz izni verirseniz sayfa ziyaretlerini sayar.
          </p>
          <p>
            Sitedeki Google haritasını siz açarsanız Google kendi çerezlerini kullanabilir. Açmadığınız sürece yüklenmez.
          </p>
        </article>
        <article className="reveal">
          <h2>İşlenen veriler ve aktarım</h2>
          <p>
            Bu çerezlerle IP adresiniz, cihaz ve tarayıcı bilginiz, çerez kimliğiniz ve sitedeki hareketleriniz otomatik yolla işlenir. İzin verdiğiniz amaçla sınırlı olarak Google, Meta, Microsoft ve Ahrefs’e aktarılır. Bu şirketlerin sunucuları yurt dışında bulunabilir.
          </p>
        </article>
        <article className="reveal">
          <h2>Haklarınız</h2>
          <p>
            KVKK m. 11 kapsamındaki taleplerinizi {ADDRESS} adresine yazılı olarak veya <a href={`mailto:${EMAIL}`}>{EMAIL}</a> adresine e-postayla iletebilirsiniz.
          </p>
        </article>
      </section>
    </div>
  )
}

export function PrivacyPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Kurumsal" title="Gizlilik Politikamız" text="Kişisel verilerinizin nasıl işlendiği ve korunduğu hakkında bilgilendirme." crumbs={CRUMB} />
      <CorporateNav />
      <section className="wrap legal">
        {privacySections.map(sec => (
          <article key={sec.title} className="reveal">
            <h2>{sec.title}</h2>
            {sec.paragraphs.map(p => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {sec.title.startsWith('Çerez') && (
              <p>
                <Link to="/cerez-aydinlatma-metni">Çerez Aydınlatma Metni</Link>
              </p>
            )}
            {sec.list && (
              <ul>
                {sec.list.map(li => (
                  <li key={li.slice(0, 40)}>{li}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
    </div>
  )
}

function MapFrame() {
  const [show, setShow] = useState(false)
  if (show) return <iframe title="Slimwell Group konumu" src={MAP_EMBED} referrerPolicy="no-referrer-when-downgrade" />
  return (
    <div className="map-ask">
      <button type="button" className="btn glass" onClick={() => setShow(true)}>
        Haritayı göster
      </button>
      <p>Harita Google’dan yüklenir. Google kendi çerezlerini kullanabilir.</p>
    </div>
  )
}

const CONTACT_FIELDS: Field[] = [
  { name: 'name', label: 'Ad Soyad', required: true, half: true, autoComplete: 'name' },
  { name: 'email', label: 'E-posta', type: 'email', required: true, half: true, autoComplete: 'email' },
  { name: 'phone', label: 'Telefon', type: 'tel', required: true, half: true, autoComplete: 'tel' },
  { name: 'company', label: 'İşletme adı', half: true, autoComplete: 'organization' },
  { name: 'city', label: 'İl', required: true, half: true, autoComplete: 'address-level1' },
  { name: 'district', label: 'İlçe', half: true, autoComplete: 'address-level2' },
  { name: 'interest', label: 'Bilgi almak istediğiniz alan', type: 'checks', options: [...categories.map(c => c.name), 'Dermokozmetik Markalar'] },
  { name: 'message', label: 'Mesajınız', type: 'textarea', placeholder: 'Merak ettiklerinizi yazın.' },
]

export function ContactPage() {
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  const cards = [
    { title: 'Telefon', value: PHONE, href: PHONE_HREF },
    { title: 'WhatsApp', value: 'Hemen yazın', href: WHATSAPP, external: true },
    { title: 'E-posta', value: EMAIL, href: `mailto:${EMAIL}` },
    { title: 'Teknik servis', value: 'Servis talebi', href: `${import.meta.env.BASE_URL}teknik-servis`, internal: '/teknik-servis' },
    { title: 'Facebook', value: 'SlimwellGroup', href: FACEBOOK_URL, external: true },
  ]
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="İletişim"
        title="Bize ulaşın"
        text="Cihazlarımız, markalarımız ve iş ortaklığı için ekibimiz size yardımcı olmaya hazır."
        crumbs={[{ to: '/iletisim', label: 'İletişim' }]}
      />
      <section className="studio contact-form-section" id="form">
        <div className="wrap form-wrap">
          <div className="form-card reveal">
            <h2>Bilgi formu</h2>
            <p className="form-lead">Cihazlarımız ve markalarımız hakkında bilgi almak için formu doldurun, ekibimiz size dönsün.</p>
            <RequestForm title="Web sitesi bilgi talebi" fields={CONTACT_FIELDS} />
          </div>
          <aside className="form-aside reveal">
            <h3>Doğrudan ulaşın</h3>
            <p>Hafta içi 09:00–18:00 arası arayabilirsiniz.</p>
            <a className="btn dark" href={PHONE_HREF}>
              {PHONE}
            </a>
            <a className="btn ghost-dark" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </aside>
        </div>
      </section>
      <section className="wrap contact-grid">
        {cards.map(c => (
          <a
            key={c.title}
            href={c.href}
            onClick={c.internal ? e => { e.preventDefault(); navigate(c.internal) } : undefined}
            className="ccard reveal"
            onPointerMove={tilt}
            onPointerLeave={untilt}
            {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            <div className="ccard-inner">
              <span>{c.title}</span>
              <strong>{c.value}</strong>
              <i>↗</i>
            </div>
          </a>
        ))}
      </section>
      <section className="wrap map-wrap reveal">
        <div className="map-card">
          <div className="map-info">
            <p className="eyebrow">
              <span className="dot" /> Genel merkez
            </p>
            <h2>Slimwell Group</h2>
            <p>{ADDRESS}</p>
          </div>
          <MapFrame />
        </div>
      </section>
    </div>
  )
}
