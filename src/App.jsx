import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Skills } from './sections/Skills/Skills';
import { Experience } from './sections/Experience/Experience';
import { Projects } from './sections/Projects/Projects';
import { Education } from './sections/Education/Education';
import { Achievements } from './sections/Achievements/Achievements';
import { Certificates } from './sections/Certificates/Certificates';
import { CodingProfiles } from './sections/CodingProfiles/CodingProfiles';
import { Contact } from './sections/Contact/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Certificates />
        <CodingProfiles />
        <Contact />
      </Layout>
    </ThemeProvider>
  );
}
