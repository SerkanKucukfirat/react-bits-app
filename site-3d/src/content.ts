import { brands, categories, devices, longevityDevices, type Device } from '@shared/data'

export { brands, devices, categories, type Device }
export {
  ABOUT_PAGE,
  ABOUT_TEXT,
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
  SERVICE_URL,
  WHATSAPP,
  bySlug,
  fairs,
  inCategory,
  longevityDevices,
  faqs,
  privacySections,
  stats,
} from '@shared/data'

const UPLOADS = import.meta.env.BASE_URL.replace(/3d\/$/, '') + 'wp/'

// Slimwell Group logosu (beyaz, saydam zemin): menü ve alt bilgide kullanılır
export { default as LOGO } from './assets/slimwell-group-logo.png'

// Heocademy eğitim platformu: menüdeki ve alt bilgideki Heocademy bağlantıları buraya gider
export const HEOCADEMY_URL = 'https://slimwell.heocademy.com'

// The classic site sits one level up from /3d/
export const CLASSIC = import.meta.env.BASE_URL.replace(/3d\/$/, '')
// Slider and brand images: a 1242 px copy for ordinary screens, the 1672 px original for sharp (retina) ones.
// Images without a "-1242" copy are served as they are.
const HAS_1242 = /\/(Playskin|Protokol-Stria|Casmara|Ericson|Wishpro|Cryo|slider-1|Longevity)\.webp$/
export const imgProps = (src: string, sizes: string) =>
  HAS_1242.test(src)
    ? { src, srcSet: `${src.replace(/\.webp$/, '-1242.webp')} 1242w, ${src} 1672w`, sizes, width: 1672, height: 941 }
    : src.endsWith('1100x619.webp')
      ? { src, width: 1100, height: 619 }
      : { src }
export const devicePage = (d: Device) => `/cihazlar/${d.slug}`

// The large banners from the slimwell.com.tr homepage sliders
export type Slide = { image: string; eyebrow: string; title: string; tab: string; text: string; tone: string; to?: string; series?: Device[] }
export const slides: Slide[] = [
  {
    // the devices stand in five equal columns of the picture; their names are laid over it as links
    image: `${UPLOADS}2026/12/Longevity.webp`,
    eyebrow: 'Yeni seri',
    title: 'Longevity serisi',
    tab: 'Longevity',
    text: 'Beş cihaz, tek bir yenilenme yolculuğu.',
    tone: '#ff5a4d',
    to: '/longevity',
    series: longevityDevices,
  },
  {
    image: brands.find(b => b.name === 'Playskin')!.image,
    eyebrow: 'Kore cam cilt',
    title: 'Playskin',
    tab: 'Playskin',
    text: 'Lipozom teknolojisiyle Kore cam cilt protokolü.',
    tone: '#f5b8c8',
  },
  {
    image: brands.find(b => b.name === 'Protocol Stria')!.image,
    eyebrow: 'Vücut bakımı',
    title: 'Protocol Stria',
    tab: 'Protocol Stria',
    text: '“Çatlakta Devrim” mottosuyla yeni standart.',
    tone: '#7fcf9f',
  },
  {
    image: brands.find(b => b.name === 'Casmara')!.image,
    eyebrow: 'Dermokozmetik',
    title: 'Casmara',
    tab: 'Casmara',
    text: 'Profesyonel yüz bakımında İspanyol uzmanlığı.',
    tone: '#e9cfb4',
  },
  {
    image: brands.find(b => b.name === 'Ericson Laboratoire')!.image,
    eyebrow: 'Anti-aging',
    title: 'Ericson Laboratoire',
    tab: 'Ericson',
    text: 'Supreme 4D ile Paris’ten ileri bakım.',
    tone: '#ff7a7a',
  },
  {
    image: brands.find(b => b.name === 'WishPro')!.image,
    eyebrow: 'Manyetik infüzyon',
    title: 'WishPro',
    tab: 'WishPro',
    text: 'Bilimin gücünü cildinizde hissedin.',
    tone: '#6fb6ff',
  },
  {
    image: `${UPLOADS}2026/10/Cryo.webp`,
    eyebrow: 'Yeni · Cryo',
    title: 'Cryo Q One',
    tab: 'Cryo Q One',
    text: '−110°C’ye varan kontrollü soğuk deneyimi.',
    tone: '#9fd8ff',
  },
  {
    image: `${UPLOADS}2026/09/slider-1.webp`,
    eyebrow: 'Diyetisyenlerin tercihi',
    title: 'Infra Step · Rollshape · Infrashape · Vacu Activ',
    tab: 'Cihaz ailesi',
    text: 'Zayıflama ve incelmede yeni nesil cihaz ailesi.',
    tone: '#dfe6f0',
  },
  {
    image: `${UPLOADS}2026/08/1100x619.webp`,
    eyebrow: '17–20 Aralık · Gloria Verde Resort',
    title: 'Yıldızlar Kongresi 2026',
    tab: 'Yıldızlar Kongresi',
    text: 'Slimwell Group 3. yıl buluşması.',
    tone: '#e7c9a3',
  },
]

// Devices that have a transparent cut-out in public/devices/3d
const CUTOUTS = new Set([
  'halo-renew', 'pemf-bed', 'red-couch-360', 'red-couch-oxy',
  'cryo-q-one', 'infra-step', 'rollshape', 'infrashape', 'vacuactiv', 'hydroshape', 'rollbeautyline', 'aquaslimmer', 'activshape', 'emfit-plus-neo',
  'beautyline', 'bodyshape', 'bodyslimmer', 'rollslimmer', 'infraslimmer', 'activcouch', 'couchslimmer',
])
// bump when a cutout file is replaced, so browsers drop the cached old image
const CUTOUT_VERSION = '7'
export const cutoutOf = (d: Device) => (CUTOUTS.has(d.slug) ? `${CLASSIC}devices/3d/${d.slug}.webp?v=${CUTOUT_VERSION}` : undefined)

// The company's page on Kariyer.net, with its open positions
export const CAREER_URL = 'https://www.kariyer.net/firma-profil/slimwell-group-a-s-171009-182553'

export const corporatePages = [
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/is-ortaklarimiz', label: 'İş Ortaklarımız' },
  { to: '/fuarlarimiz', label: 'Fuarlarımız' },
  { to: '/sertifika-ve-belgelerimiz', label: 'Sertifika ve Belgelerimiz' },
  { to: '/sik-sorulan-sorular', label: 'Sık Sorulan Sorular' },
  { to: '/gizlilik-politikamiz', label: 'Gizlilik Politikamız' },
  { to: '/blog', label: 'Blog' },
]

// Devices shown in the 3D showroom (product shots on white)
export const showroom = [
  'cryo-q-one',
  'halo-renew',
  'pemf-bed',
  'red-couch-360',
  'red-couch-oxy',
  'infra-step',
  'rollshape',
  'infrashape',
  'vacuactiv',
  'hydroshape',
  'aquaslimmer',
  'activshape',
  'emfit-plus-neo',
  'beautyline',
  'bodyshape',
  'bodyslimmer',
  'rollslimmer',
  'infraslimmer',
  'activcouch',
  'couchslimmer',
]
  .map(slug => devices.find(d => d.slug === slug))
  .filter((d): d is Device => Boolean(d))
  // transparent cut-outs, so no blend tricks are needed (they fail in Safari)
  .map(d => ({ ...d, cutout: cutoutOf(d)! }))

export const technologies = [
  { code: 'IR', title: 'Infrared ısı', text: 'Derin dokuya ulaşan kızılötesi ısı ile egzersizin etkisini artırır.' },
  { code: 'VAC', title: 'Vakum', text: 'Alçak basınç ortamında hareket ederken kilo kaybını en üst seviyeye taşır.' },
  { code: 'CRY', title: 'Kriyo', text: 'Kontrollü soğuk uygulama ile recovery ve wellness rutinlerine yeni yaklaşım.' },
  { code: 'COL', title: 'Kolajen', text: 'Kolajen ışığı ile cildin sıkılaşmasını ve yenilenmesini destekler.' },
  { code: 'O₃', title: 'Ozon', text: 'Ozon teknolojisi ile hijyenik ve ferah bir seans ortamı sağlar.' },
  { code: 'ION', title: 'Hava iyonizasyonu', text: 'Negatif iyonlarla kabin içi havayı tazeler, seansı konforlu kılar.' },
]
