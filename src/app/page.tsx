import { Hero } from "@/components/home/Hero";
import { LatestDrop } from "@/components/home/LatestDrop";
import { Categories } from "@/components/home/Categories";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { Editorial } from "@/components/home/Editorial";
import { BestSellers } from "@/components/home/BestSellers";
import { LookbookStrip } from "@/components/home/LookbookStrip";
import { Story } from "@/components/home/Story";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestDrop />
      <Categories />
      <FeaturedCollections />
      <Editorial />
      <BestSellers />
      <LookbookStrip />
      <Story />
    </>
  );
}
