import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import {
  AboutPage,
  BrandsPage,
  CertificatesPage,
  ContactPage,
  CookiePage,
  FairsPage,
  FaqPage,
  PartnersPage,
  PrivacyPage,
} from './pages/Corporate'
import AcademyPage from './pages/Academy'
import { BlogPage, BlogPost } from './pages/Blog'
import ServicePage from './pages/Service'
import DeviceDetail from './pages/DeviceDetail'
import Devices from './pages/Devices'
import Home from './pages/Home'
import LongevityPage from './pages/Longevity'
import NotFound from './pages/NotFound'

// The 3D site is served from <base>/3d/; strip the trailing slash for the router
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cihazlar" element={<Devices />} />
          <Route path="cihazlar/:slug" element={<DeviceDetail />} />
          <Route path="longevity" element={<LongevityPage />} />
          <Route path="markalar" element={<BrandsPage />} />
          <Route path="hakkimizda" element={<AboutPage />} />
          <Route path="is-ortaklarimiz" element={<PartnersPage />} />
          <Route path="fuarlarimiz" element={<FairsPage />} />
          <Route path="sertifika-ve-belgelerimiz" element={<CertificatesPage />} />
          <Route path="sik-sorulan-sorular" element={<FaqPage />} />
          <Route path="gizlilik-politikamiz" element={<PrivacyPage />} />
          <Route path="cerez-aydinlatma-metni" element={<CookiePage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="heocademy" element={<AcademyPage />} />
          <Route path="iletisim" element={<ContactPage />} />
          <Route path="teknik-servis" element={<ServicePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
