import Navbar from "./Navbar";
import Hero from "./Hero";
import Stats from "./Stats";
import Features from "./Features";
// import HowItWorks from "./HowItWorks";
import ExploreCentres from "./ExploreCentres";
import BuiltFor from "./BuiltFor";
import CTA from "./CTA";
import Footer from "./Footer";
import MachineCategories from "./MachineCategories";
import Expertsdata from "./Expertsdata";
import Expertteam from '../components/landingPage/Expertsdata.jsx'

export default function Landing() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      {/* <HowItWorks /> */}
       <Expertteam/>
      <MachineCategories />
      <ExploreCentres />
      {/* <BuiltFor /> */}
      {/* <Expertsdata /> */}
      <CTA />
   
      <Footer />
    </div>
  );
}