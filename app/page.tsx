import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import SignatureServices from "./components/SignatureServices";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <About />
      <SignatureServices />
      <Services />
      <Portfolio />
      <Testimonials />
      <Footer />
    </main>
  );
}
