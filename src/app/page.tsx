import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AvailableOn from './components/AvailableOn';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AvailableOn />
        <Features />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
