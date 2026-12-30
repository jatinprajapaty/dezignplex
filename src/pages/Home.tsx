import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import TrustedClients from '../components/TrustedClients';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import Process from '../components/Process';
import FAQ from '../components/FAQ';
import { useTitle } from '../hooks/useTitle';

export default function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <Gallery />
      <TrustedClients />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <Process />
      <FAQ />
    </>
  );
}
