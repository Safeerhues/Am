import HeroSection from "@/components/HeroSection";
import Featured from "@/components/featured";
import Sticky from "@/components/ui/sticky";
import MusicSchoolContent from "@/components/testimonals";
import UpcomingWebinars from "@/components/upcoming";
import Instructors from "@/components/wavy";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <HeroSection />
      <Featured />
      <Sticky />
      <MusicSchoolContent />
      <UpcomingWebinars />
      <Instructors />
      <Footer />
    </main>
  );
}