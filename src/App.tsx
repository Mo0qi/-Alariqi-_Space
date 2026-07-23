import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Portfolio } from '@/components/Portfolio';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Gallery } from '@/components/Gallery';
import { Blog } from '@/components/Blog';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { AnimatedBackground, Cursor } from '@/components/BackgroundEffects';

function App() {
  return (
    <>
      <AnimatedBackground />
      <Cursor />
      <div className="relative min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Skills />
          <Experience />
          <Gallery />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
