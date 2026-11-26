import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Sertifikasi from "@/components/Sertifikasi";
import StockTicker from "@/components/StockTicker";
import PainPoint from "@/components/PainPoint";
import InsiderNews from "@/components/InsiderNews";
import CatalystAnalysis from "@/components/CatalystAnalysis";
import WhyUs from "@/components/WhyUs";
import LearningOutcomes from "@/components/LearningOutcomes";
import Classes from "@/components/Classes";
import Guarantee from "@/components/Guarantee";
import FAQ from "@/components/FAQ";
import CtaFinal from "@/components/CtaFinal";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sertifikasi />
      <StockTicker />
      <PainPoint />
      <InsiderNews />
      <CatalystAnalysis />
      <WhyUs />
      <LearningOutcomes />
      <Classes />
      <Guarantee />
      <FAQ />
      <CtaFinal />
      <Footer />
      <StickyMobileCta />
      <FloatingWhatsApp />
    </>
  );
}
