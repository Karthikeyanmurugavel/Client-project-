import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyCta from "@/components/layout/StickyCta";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import LimeCta from "@/components/sections/LimeCta";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <Work />
        <Process />
        <About />
        <LimeCta />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
