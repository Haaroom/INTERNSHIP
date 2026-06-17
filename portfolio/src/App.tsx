import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import AICommandCenter from './components/sections/AICommandCenter';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import LearningJourney from './components/sections/LearningJourney';
import GitHubAnalytics from './components/sections/GitHubAnalytics';
import Certifications from './components/sections/Certifications';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import ParticleField from './components/effects/ParticleField';
import MouseGlow from './components/effects/MouseGlow';

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Global effects */}
      <div className="aurora-bg" />
      <div className="grid-bg" />
      <ParticleField />
      <MouseGlow />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <AICommandCenter />
        <Skills />
        <Projects />
        <Experience />
        <LearningJourney />
        <GitHubAnalytics />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
