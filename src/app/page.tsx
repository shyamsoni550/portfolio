import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101719]">
      <Navbar />
      <Header />
      <Projects />
      <About />
      <TechStack />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
