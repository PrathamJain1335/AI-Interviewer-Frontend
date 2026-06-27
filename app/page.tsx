import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import HowItWorks from "@/components/HowItWorks";
import Personas from "@/components/Personas";
import Trust from "@/components/Trust";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Personas />
        <Trust />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
