import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Presentation from './components/Presentation';
import Parcours from './components/Parcours';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FCFCFD]">
        <Hero />
        <Presentation />
        <Projects />
        <Skills />
        <Parcours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}