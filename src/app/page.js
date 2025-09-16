import AboutSection from "@/pages/AboutSection";
import HeroSection from "@/pages/HeroSection";
import Services from "@/pages/Services";
import Testimonials from "@/pages/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <Services />
      <Testimonials />
    </div>
  );
}

