import { Hero } from "@/components/hero/Hero";
import { CurrentProject } from "@/components/sections/CurrentProject";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Journal } from "@/components/sections/Journal";
import { Lens } from "@/components/sections/Lens";
import { Contact } from "@/components/sections/Contact";

/** Same section order as the original Wix home page. */
export default function Home() {
  return (
    <>
      <Hero />
      <CurrentProject />
      <About />
      <Work />
      <Journal />
      <Lens />
      <Contact />
    </>
  );
}
