import Sprite from "./components/Sprite.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import ServiceQuoteColumns from "./components/ServiceQuoteColumns.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingActionButton from "./components/FloatingActionButton.jsx";

export default function App() {
  return (
    <>
      <Sprite />
      <a className="skip-link" href="#top">
        মূল অংশে যান
      </a>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <ServiceQuoteColumns />
        <WhyUs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActionButton />
    </>
  );
}
