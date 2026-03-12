import HeroScroll from "@/components/sections/HeroScroll";
import PlaneMorph from "@/components/sections/PlaneMorph";
import ServicesList from "@/components/sections/ServicesList";
import VideoBanner from "@/components/sections/VideoBanner";
import GlobeFooter from "@/components/sections/GlobeFooter";

export default function Home() {
  return (
    <main className="w-full">
      <HeroScroll />
      <PlaneMorph />
      <ServicesList />
      <VideoBanner />
      <GlobeFooter />
    </main>
  );
}
