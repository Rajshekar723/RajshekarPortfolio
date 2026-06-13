import Cursor from '@/components/ui/Cursor';
import Noise from '@/components/ui/Noise';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Work from '@/components/sections/Work';
import Resume from '@/components/sections/Resume';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Cursor />
      <Noise />
      <Navbar />
      <main className="bg-bg">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
