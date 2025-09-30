import AboutSection from "@/pages/AboutSection";
import HeroSection from "@/pages/HeroSection";
import PartnerWithus from "@/pages/PartnerWithus";
import Services from "@/pages/Services";
import StatsSection from "@/pages/StatsSection";
import Testimonials from "@/pages/Testimonials";


export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <StatsSection/>
      <Services />
      <PartnerWithus/>
      <Testimonials />
    </div>
  );
}

