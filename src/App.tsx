import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import CaseStudy from './pages/CaseStudy';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="service" element={<ServicesPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="project" element={<WorkPage />} />
        <Route path="get-out" element={<CaseStudy slug="get-out" />} />
        <Route path="project/:slug" element={<CaseStudy />} />
        <Route path="contact-us" element={<ContactPage />} />
        <Route path="terms-conditions" element={<LegalPage doc="terms" />} />
        <Route path="privacy-policy" element={<LegalPage doc="privacy" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
