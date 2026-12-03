import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GiantTypographySection from "@/components/GiantTypographySection";
import AboutSection from "@/components/AboutSection";
import ProgramsSection from "@/components/ProgramsSection";
import HorizontalGallery from "@/components/HorizontalGallery";
import TrainersSection from "@/components/TrainersSection";
import MembershipSection from "@/components/MembershipSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <GiantTypographySection />
        <AboutSection />
        <ProgramsSection />
        <HorizontalGallery />
        <TrainersSection />
        <MembershipSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
