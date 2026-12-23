import { About } from "@/components/portfolio/about";
import { Journey } from "@/components/portfolio/journey";
import { Initiatives } from "@/components/portfolio/initiatives";
import { Recognition } from "@/components/portfolio/recognition";
import { Talks } from "@/components/portfolio/talks";
import { Contact } from "@/components/portfolio/contact";

// Everything below the hero. Loaded as its own chunk (see pages/home.tsx) so
// the first paint only needs the navbar + hero code.
export default function BelowFold() {
  return (
    <>
      <About />
      <Journey />
      <Initiatives />
      <Recognition />
      <Talks />
      <Contact />
    </>
  );
}
