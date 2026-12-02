import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { tilt, untilt, useReveal } from '../components/useReveal'
import { WHATSAPP } from '../content'
import blogIndex from '../blog/index.json'
import NotFound from './NotFound'
import { CorporateNav } from './Corporate'

export type BlogMeta = { slug: string; title: string; date: string; excerpt: string; minutes: number; cover: string | null }
export const blogs = blogIndex as BlogMeta[]
export const blogPath = (b: BlogMeta) => `/blog/${b.slug}`

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
export function trDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export function BlogCard({ b }: { b: BlogMeta }) {
  return (
    <Link to={blogPath(b)} className="post blog-card reveal" onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="post-inner">
        <span className="post-n">
          {trDate(b.date)}
        </span>
        <h3>{b.title}</h3>
        <p className="blog-excerpt">{b.excerpt}</p>
        <i>Yazıyı oku →</i>
      </div>
    </Link>
  )
}

export function BlogPage() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Slimwell Blog" title="Wellness, teknoloji ve güzellik" text="Sektörden haberler, cihaz rehberleri ve sağlıklı yaşam önerileri." crumbs={[{ to: '/blog', label: 'Blog' }]} />
      <CorporateNav />
      <section className="wrap blog-grid">
        {blogs.map(b => (
          <BlogCard key={b.slug} b={b} />
        ))}
      </section>
    </div>
  )
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export function BlogPost() {
  const { slug } = useParams()
  const meta = blogs.find(b => b.slug === slug)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const [html, setHtml] = useState<string | null>(null)

  // the article bodies live in their own chunk, loaded only when a post is opened
  useEffect(() => {
    if (!meta) return
    let live = true
    setHtml(null)
    import('../blog/posts.json').then(m => {
      const posts = m.default as Record<string, string>
      // links to our own pages carry the site base so they work when opened in a new tab
      if (live) setHtml((posts[meta.slug] ?? '').replace(/href="\/(?=[^"]*" data-internal)/g, `href="${basename}/`))
    })
    return () => {
      live = false
    }
  }, [meta])

  // a post may carry its own search title and description (set after PageHero's default title)
  useEffect(() => {
    if (!meta) return
    const m = meta as { title: string; excerpt: string; seoTitle?: string; description?: string }
    if (m.seoTitle) document.title = m.seoTitle
    const tag = document.querySelector('meta[name="description"]')
    const before = tag?.getAttribute('content') ?? ''
    tag?.setAttribute('content', m.description || m.excerpt)
    return () => tag?.setAttribute('content', before)
  }, [meta])

  useReveal(ref, [slug, html])

  if (!meta) return <NotFound />

  const i = blogs.indexOf(meta)
  const newer = blogs[i - 1]
  const older = blogs[i + 1]
  const related = blogs.filter(b => b !== meta && meta.cover && b.cover === meta.cover).slice(0, 3)
  const more = related.length ? related : blogs.filter(b => b !== meta).slice(0, 3)

  // in-article links to our own pages stay in the app instead of reloading
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a[data-internal]')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(a.getAttribute('href')!.slice(basename.length))
  }

  return (
    <div ref={ref} key={meta.slug}>
      <PageHero
        className="page-hero--article"
        eyebrow="Slimwell Blog"
        title={meta.title}
        text={trDate(meta.date)}
        crumbs={[{ to: '/blog', label: 'Blog' }]}
      />
      <section className="studio">
        <div className="wrap article-wrap">
          {html === null ? (
            <p className="article-loading">Yazı yükleniyor…</p>
          ) : (
            <div className="article" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
          )}
          <aside className="article-cta reveal">
            <p>Cihazlarımız ve işletmenize uygun çözümler için ekibimize yazın.</p>
            <a className="btn dark" href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp’tan yazın <span>↗</span>
            </a>
          </aside>
        </div>
        <div className="wrap dd-pager article-pager">
          {older ? (
            <Link to={blogPath(older)}>
              <span>← Önceki yazı</span>
              <strong>{older.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link to={blogPath(newer)} className="next">
              <span>Sonraki yazı →</span>
              <strong>{newer.title}</strong>
            </Link>
          )}
        </div>
      </section>
      <section className="wrap blog-grid blog-more">
        <h2 className="reveal">Diğer yazılar</h2>
        {more.map(b => (
          <BlogCard key={b.slug} b={b} />
        ))}
      </section>
    </div>
  )
}
