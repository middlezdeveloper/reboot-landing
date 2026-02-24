import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProofBar from "@/components/SocialProofBar";
import PainPoints from "@/components/PainPoints";
import Features from "@/components/Features";
import AppPreview from "@/components/AppPreview";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import BlogTeaser from "@/components/BlogTeaser";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProofBar />
        <PainPoints />
        <Features />
        <AppPreview />
        <Pricing />
        <Testimonials />
        <BlogTeaser />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
