import Navbar from "@/components/landing/Navbar";

import HeroSection from "@/components/landing/HeroSection";

import FeaturesSection from "@/components/landing/FeaturesSection";

import LoanSection from "@/components/landing/LoanSection";

import CtaSection from "@/components/landing/CtaSection";

import Footer from "@/components/landing/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />

      <HeroSection />

      <FeaturesSection />

      <LoanSection />

      <CtaSection />

      <Footer />
    </div>
  );
}

export default LandingPage;
