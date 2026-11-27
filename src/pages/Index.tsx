import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ChristmasMenuPromo from "@/components/sections/ChristmasMenuPromo";
import AboutSection from "@/components/sections/AboutSection";
import MenuSection from "@/components/sections/MenuSection";
import GallerySection from "@/components/sections/GallerySection";
import ReservationSection from "@/components/sections/ReservationSection";
import ContactSection from "@/components/sections/ContactSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

const Index = () => {
  const location = useLocation();

  // Handle hash navigation on page load
  useEffect(() => {
    if (!location.hash) return;

    const target = document.getElementById(location.hash.slice(1));
    const main = target?.closest("main");
    if (!target || !main) return;

    const scrollToTarget = () => target.scrollIntoView({ behavior: "instant" });
    const frame = requestAnimationFrame(scrollToTarget);
    // Earlier sections can resize as their content loads after navigation.
    const observer = new ResizeObserver(scrollToTarget);
    observer.observe(main);

    const stop = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      clearTimeout(timeout);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("keydown", stop);
    };
    const timeout = window.setTimeout(stop, 3000);
    window.addEventListener("pointerdown", stop);
    window.addEventListener("wheel", stop);
    window.addEventListener("keydown", stop);
    return stop;
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ChristmasMenuPromo />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReservationSection />
        <NewsletterSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
