import Header from './layouts/Header';
import Hero from './sections/Hero';
import BuySection from './sections/BuySection';
import About from './sections/About';
import Contact from './sections/Contact';
import './styles/main.css';
import Footer from './layouts/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BuySection />
        <Contact />
        <About />
      </main>
      <Footer/>
    </>
  );
}