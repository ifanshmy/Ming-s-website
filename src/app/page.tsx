import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Highlights } from "@/components/sections/Highlights";
import { Lens } from "@/components/sections/Lens";
import { Journal } from "@/components/sections/Journal";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Highlights />
      <Lens />
      <Journal />
      <Contact />
    </>
  );
}
