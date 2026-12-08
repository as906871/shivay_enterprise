import Navbar from '../components/site/Navbar';
import Hero from '../components/site/Hero';
import Marquee from '../components/site/Marquee';
import About from '../components/site/About';
import Services from '../components/site/Services';
import Projects from '../components/site/Projects';
import Process from '../components/site/Process';
import Testimonials from '../components/site/Testimonials';
// import Team from '../components/site/Team';
import FAQ from '../components/site/FAQ';
import CallToAction from '../components/site/CallToAction';
import Contact from '../components/site/Contact';
import Footer from '../components/site/Footer';
import { FloatingActions, Preloader, ScrollProgress } from '../components/site/Extras';

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        {/* <Team /> */}
        <FAQ />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
