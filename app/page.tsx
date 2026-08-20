import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import ContactCTA from "@/components/ContactCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";

export default function Home() {
  return (
    <>
      <IntroLoader />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <WhyMe />
        <ContactCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
