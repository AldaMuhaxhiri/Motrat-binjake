import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { JoinCta } from "@/components/sections/JoinCta";
import { KidsArea } from "@/components/sections/KidsArea";
import { Specialties } from "@/components/sections/Specialties";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <KidsArea />
      <Specialties />
      <JoinCta />
    </>
  );
}
