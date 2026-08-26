import { Hero } from '../components/Hero';
import { WhatIBuild } from '../components/WhatIBuild';
import { Projects } from '../components/Projects';
import { AIWork } from '../components/AIWork';
import { Skills } from '../components/Skills';
import { About } from '../components/About';
import { Contact } from '../components/Contact';

export function HomePage() {
  return (
    <>
      <Hero />
      <WhatIBuild />
      {/* <Projects /> */}
      {/* <AIWork /> */}
      <Skills />
      <About />
      {/* <Contact /> */}
    </>
  );
}
