import React, { useState } from 'react';
import Header from './Header';
import About from './sections/About';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Accolades from './sections/Accolades';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import CyberAwareness from './CyberAwareness';

const MainPage: React.FC = () => {
  const [showCyberAwareness, setShowCyberAwareness] = useState(false);

  const handleCyberAwarenessClick = () => {
    setShowCyberAwareness(true);
  };

  const handleBackToPortfolio = () => {
    setShowCyberAwareness(false);
  };

  if (showCyberAwareness) {
    return <CyberAwareness onBack={handleBackToPortfolio} />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header onCyberAwarenessClick={handleCyberAwarenessClick} />
      <main className="relative">
        <About />
        <Experience />
        <Education />
        <Certifications />
        <Accolades />
        <Skills />
        <Contact />
      </main>
    </div>
  );
};

export default MainPage;