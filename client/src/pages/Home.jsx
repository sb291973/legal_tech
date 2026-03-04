import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Engines from "../components/Engines/Engines";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Results from "../components/Results/Results";
import Pricing from "../components/Pricing/Pricing";
import CTA from "../components/CTA/CTA";
import Footer from "../components/Footer/Footer";
import DashboardPreview from "../components/DashboardPreview/DashboardPreview";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <DashboardPreview />
      <Engines />
      <HowItWorks />
      <Results />
      <Pricing />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;