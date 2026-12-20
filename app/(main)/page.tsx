import Hero from "../components/main/Hero";
import Services from "../components/main/Services";
import VideoShowcase from "../components/main/VideoShowcase";
import PortfolioShowcase from "../components/main/PortfolioShowcase";
import ProcessSteps from "../components/main/ProcessSteps";
import PainPoints from "../components/main/PainPoints";
import InstitutionalBanners from "../components/main/InstitutionalBanners";
import TrabajaConNosotros from "../components/main/TrabajaConNosotros";
import FaqSection from "../components/main/FaqSection";
import BlogCarousel from "../components/main/BlogCarousel";

export default function Home() {
  return (
    <main className="w-full flex flex-col bg-white relative">
      <Hero />
      <Services />
      <VideoShowcase />
      <PortfolioShowcase />
      <ProcessSteps />
      <PainPoints />
      <InstitutionalBanners />
      <TrabajaConNosotros />
      <FaqSection />
      <BlogCarousel />
    </main>
  );
}
