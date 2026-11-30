import { Hero } from "@/components/hero/Hero";
import { CurrentProject } from "@/components/sections/CurrentProject";
import { About } from "@/components/sections/About";
import { HighlightsIntro } from "@/components/sections/HighlightsIntro";
import { Highlights } from "@/components/sections/Highlights";
import { Work } from "@/components/sections/Work";
import { Journal } from "@/components/sections/Journal";
import { Lens } from "@/components/sections/Lens";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CurrentProject />
      <HighlightsIntro />
      <Highlights />
      <Work />
      <Journal />
      <Lens />
      <Contact />
    </>
  );
}
