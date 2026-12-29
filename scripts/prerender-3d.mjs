// GitHub Pages has no SPA fallback for /3d/*, so every route of the 3D site gets its own
// copy of index.html (dist/3d/<route>/index.html). Device slugs are read from src/data.ts.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve(process.env.LIVE === '1' ? 'dist' : 'dist/3d')
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const data = fs.readFileSync('src/data.ts', 'utf8')
const slugs = [...data.matchAll(/^\s+slug: '([a-z0-9-]+)',\n\s+name:/gm)].map(m => m[1])
const posts = JSON.parse(fs.readFileSync('site-3d/src/blog/index.json', 'utf8')).map(p => p.slug)

const routes = [
  'cihazlar',
  'longevity',
  'markalar',
  'hakkimizda',
  'is-ortaklarimiz',
  'fuarlarimiz',
  'sertifika-ve-belgelerimiz',
  'sik-sorulan-sorular',
  'gizlilik-politikamiz',
  'cerez-aydinlatma-metni',
  'blog',
  'heocademy',
  'iletisim',
  'teknik-servis',
  ...slugs.map(s => `cihazlar/${s}`),
  ...posts.map(s => `blog/${s}`),
]
// blog posts get their own title and description in the static HTML, so search engines see them before any script runs
const postMeta = Object.fromEntries(JSON.parse(fs.readFileSync('site-3d/src/blog/index.json', 'utf8')).map(p => [`blog/${p.slug}`, p]))
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// The other pages get their own title and description too (titles as PageHero sets them at runtime),
// so no two pages share one in the static HTML.
const pageMeta = {
  cihazlar: ['Cihazlarımız', 'Avrupa Birliği’nde üretilen zayıflama, incelme ve wellness teknolojileri. Güzellik merkezi, klinik ve spa için doğru Slimwell cihazını keşfedin.'],
  longevity: ['Longevity serisi', 'Slimwell Longevity serisi: Cryo Q One, Halo ReNew, PEMF Bed, Red Couch 360 ve Red Couch Oxy. Beş cihaz, tek bir yenilenme yolculuğu.'],
  markalar: ['Dünya markaları, tek çatı', 'Slimwell Group markaları: özgün AR-GE markalarımız Playskin ve Protocol Stria ile Türkiye distribütörü olduğumuz Casmara, Ericson Laboratoire ve WishPro.'],
  hakkimizda: ['Hakkımızda', '2015’ten bu yana “İncelmede Devrim” vizyonuyla zayıflama, wellness ve güzellik teknolojileri sunan Slimwell Group’u tanıyın.'],
  'is-ortaklarimiz': ['İş Ortaklarımız', 'Türkiye’nin 81 ilinde güzellik merkezleri, klinikler ve spalarla birlikte büyüyoruz. Slimwell iş ortaklarını tanıyın.'],
  fuarlarimiz: ['Fuarlarımız', 'Slimwell Group, sektörün buluştuğu fuar ve kongrelerde zayıflama ve wellness alanındaki yeni teknolojilerini tanıtıyor.'],
  'sertifika-ve-belgelerimiz': ['Sertifika ve Belgelerimiz', 'Slimwell cihazlarının kalite ve güvenlik sertifikaları: kalite ve güvenliği belgelerle taahhüt ediyoruz.'],
  'sik-sorulan-sorular': ['Sık Sorulan Sorular', 'Slimwell cihazları, eğitimleri ve hizmetleri hakkında sık sorulan sorular ve yanıtları.'],
  'gizlilik-politikamiz': ['Gizlilik Politikamız', 'Slimwell Group gizlilik politikası: kişisel verilerinizin nasıl işlendiği ve korunduğu hakkında bilgilendirme.'],
  'cerez-aydinlatma-metni': ['Çerez Aydınlatma Metni', 'Slimwell Group sitesinde kullanılan çerezler, amaçları, süreleri ve çerez tercihinizi nasıl değiştireceğiniz.'],
  blog: ['Wellness, teknoloji ve güzellik', 'Slimwell Blog: sektörden haberler, cihaz rehberleri ve sağlıklı yaşam önerileri.'],
  heocademy: ['Heocademy', 'Slimwell eğitim platformu Heocademy: cihaz ve uygulama eğitimleri.'],
  iletisim: ['Bize ulaşın', 'Slimwell Group iletişim: cihazlarımız, markalarımız ve iş ortaklığı için ekibimiz size yardımcı olmaya hazır.'],
  'teknik-servis': ['Servis talebi oluşturun', 'Slimwell teknik servis: Türkiye genelinde cihaz arızalarına en geç 48 saat içinde müdahale. Tüm cihazlarımız 2 yıl garantilidir.'],
}
// devices: their name and the opening of their own description, from src/data.ts. Some descriptions
// are built by functions, so the file is loaded, not parsed: Node runs it from a temporary copy in which
// Vite's import.meta.env.BASE_URL (only used for image paths, not read here) is a plain string.
const clip = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '') + '…')
const dataCopy = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-')), 'data.ts')
fs.writeFileSync(dataCopy, data.replaceAll('import.meta.env.BASE_URL', "'/'"))
const { devices } = await import(pathToFileURL(dataCopy).href)
for (const d of devices) pageMeta[`cihazlar/${d.slug}`] = [d.name, clip(d.description[0])]

// Live site only: each page names its own address on the canonical host (www), as the sitemap does.
const CANONICAL = 'https://www.slimwell.com.tr/'
const withMeta = (page, r, title, description) => {
  let out = page
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
  if (process.env.LIVE === '1' && r !== 'heocademy') {
    out = out.replace('</title>', `</title>\n    <link rel="canonical" href="${CANONICAL}${r ? r + '/' : ''}" />`)
  }
  return out
}
const pageHtml = r => {
  const p = postMeta[r]
  if (p) return withMeta(html, r, p.seoTitle || `${p.title} — Slimwell Group`, p.description || p.excerpt)
  const [title, description] = pageMeta[r]
  return withMeta(html, r, `${title} — Slimwell Group`, description)
}
for (const r of routes) {
  if (!postMeta[r] && !pageMeta[r]) throw new Error(`prerender: no title/description for ${r}`)
  fs.mkdirSync(path.join(dist, r), { recursive: true })
  fs.writeFileSync(path.join(dist, r, 'index.html'), pageHtml(r))
}
// the home page keeps its own title and description, and gets its canonical address
const homeTitle = html.match(/<title>([^<]*)<\/title>/)[1]
const homeDesc = html.match(/<meta name="description" content="([^"]*)" \/>/)[1]
fs.writeFileSync(path.join(dist, 'index.html'), withMeta(html, '', homeTitle, homeDesc))
fs.writeFileSync(path.join(dist, '404.html'), html)
console.log(`prerendered ${routes.length} routes (${slugs.length} devices, ${posts.length} posts)`)

// Live site only: addresses of the old WordPress site (still in Google) forward to their new pages.
// GitHub Pages cannot send real 301s, so each old path gets a tiny page that redirects at once.
if (process.env.LIVE === '1') {
  const map = JSON.parse(fs.readFileSync('scripts/old-urls.json', 'utf8'))
  let n = 0
  for (const [from, to] of Object.entries(map)) {
    const file = path.join(dist, from, 'index.html')
    if (fs.existsSync(file)) continue // a real page of the new site lives here
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(
      file,
      `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Slimwell Group</title>` +
        `<link rel="canonical" href="${to}"><meta name="robots" content="noindex">` +
        `<meta http-equiv="refresh" content="0; url=${to}">` +
        `<script>location.replace(${JSON.stringify(to)} + location.hash)</script></head>` +
        `<body><a href="${to}">Sayfa taşındı, devam etmek için tıklayın</a></body></html>\n`,
    )
    n++
  }
  console.log(`old-site redirects: ${n}`)
}

// Live site only: sitemap.xml and robots.txt for search engines, built from the same route list,
// so a new device or blog post is listed automatically. heocademy only forwards to another site.
if (process.env.LIVE === '1') {
  const SITE = 'https://www.slimwell.com.tr/'
  const urls = ['', ...routes.filter(r => r !== 'heocademy')].map(r => SITE + (r ? r + '/' : ''))
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n') +
      '\n</urlset>\n',
  )
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`)
  console.log(`sitemap: ${urls.length} urls`)
}
