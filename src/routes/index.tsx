import { createFileRoute } from "@tanstack/react-router";
import Hero from "../components/Hero";
import Proof from "../components/Proof";
import About from "../components/About";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import ProjectsGrid from "../components/ProjectsGrid";
import Contact from "../components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ashish Pipaliya, React Native Engineer" },
      {
        name: "description",
        content:
          "React Native engineer in Surat, India. 15+ production apps, five with over 1 million Google Play installs each.",
      },
      { property: "og:title", content: "Ashish Pipaliya, React Native Engineer" },
      {
        property: "og:description",
        content:
          "15+ production apps, five with over 1 million Google Play installs each. React Native, TypeScript, payments and store releases.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <About />
      <Skills />
      <Experience />
      <Education />
      <ProjectsGrid />
      <Contact />
    </>
  );
}
