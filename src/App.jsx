import { useEffect, useState } from 'react';
import Header from './layouts/Header';
import Home from './pages/Home';
import QueHago from './pages/QueHago';
import QuienSoy from './pages/QuienSoy';
import Contact from './pages/Contact';
import About from './sections/About';
import Compra from './pages/Compra';
import './styles/main.css';
import Footer from './layouts/Footer';

function getRoute() {
  return window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : '/';
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      if (getRoute() !== '/comprar') window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  let page;
  if (route === '/que-hago') {
    page = <QueHago />;
  } else if (route === '/quien-soy') {
    page = <QuienSoy />;
  } else if (route === '/comprar') {
    page = <Compra />;
  } else if (route === '/contacto') {
    page = <Contact />;
  } else {
    page = (
      <>
        <Home />
        <About />
      </>
    );
  }

  return (
    <>
      <Header />
      <main>{page}</main>
      <Footer/>
    </>
  );
}
