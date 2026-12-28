import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Gap from "@/components/Gap";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Finance from "@/components/Finance";
import Approach from "@/components/Approach";
import WhoWeServe from "@/components/WhoWeServe";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import FranchiseBanner from "@/components/FranchiseBanner";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Gap />
        <Services />
        <HowItWorks />
        <Finance />
        <WhoWeServe />
        <Approach />
        <About />
        <Pricing />
        <FranchiseBanner />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
