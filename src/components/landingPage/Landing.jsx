import Navbar from "./Navbar";
import Hero from "./Hero";
import Stats from "./Stats";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import ExploreCentres from "./ExploreCentres";
import BuiltFor from "./BuiltFor";
import CTA from "./CTA";
import Footer from "./Footer";

export default function Landing() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <ExploreCentres />
      <BuiltFor />
      <CTA />
      <Footer />
    </div>
  );
}