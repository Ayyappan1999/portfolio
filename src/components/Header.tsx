import React, { useState, useEffect } from 'react';
import { Shield, Terminal, Search, Lock, Eye, Cpu, Menu, X } from 'lucide-react';

const TypewriterText = ({ texts }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timer = setTimeout(() => {
      const fullText = texts[currentTextIndex];
      
      if (!isDeleting && charIndex < fullText.length) {
        setCurrentText(fullText.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setCurrentText(fullText.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === fullText.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setCurrentTextIndex((currentTextIndex + 1) % texts.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, currentTextIndex, texts]);

  return (
    <span className="text-emerald-400">
      {currentText}
      <span className="animate-pulse text-emerald-400">|</span>
    </span>
  );
};

const BubbleNavItem = ({ item, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const bubbleColors = [
    'from-emerald-500 to-teal-400',
    'from-cyan-500 to-blue-400',
    'from-blue-500 to-indigo-400',
    'from-indigo-500 to-purple-400',
    'from-purple-500 to-pink-400',
    'from-pink-500 to-rose-400',
    'from-rose-500 to-orange-400'
  ];
  
  const bubbleColor = bubbleColors[index % bubbleColors.length];
  
  return (
    <div className="relative group">
      {/* Floating bubble background */}
      <div 
        className={`absolute -inset-1 bg-gradient-to-r ${bubbleColor} rounded-full opacity-0 group-hover:opacity-30 transition-all duration-500 blur-sm animate-pulse`}
        style={{ 
          animationDelay: `${index * 0.1}s`,
          transform: isHovered ? 'scale(1.2)' : 'scale(1)'
        }}
      ></div>
      
      {/* Ripple effect */}
      <div 
        className={`absolute -inset-2 bg-gradient-to-r ${bubbleColor} rounded-full opacity-0 group-hover:opacity-20 transition-all duration-700 blur-md`}
        style={{ 
          transform: isHovered ? 'scale(1.5)' : 'scale(0.8)',
          animationDelay: `${index * 0.15}s`
        }}
      ></div>
      
      {/* Main bubble */}
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          relative px-4 py-3 sm:px-6 sm:py-4 
          bg-gradient-to-r ${bubbleColor} 
          text-white font-semibold rounded-full 
          transform transition-all duration-300 
          hover:scale-110 hover:shadow-xl
          focus:outline-none focus:ring-4 focus:ring-emerald-400/50
          backdrop-blur-sm
          border border-white/20
          hover:border-white/40
          active:scale-95
          text-sm sm:text-base
          shadow-lg hover:shadow-2xl
          group-hover:shadow-emerald-400/25
        `}
        style={{ 
          boxShadow: isHovered ? `0 20px 40px -12px rgba(34, 197, 94, 0.4)` : '',
          animation: `bubble-float-${index} 6s ease-in-out infinite`
        }}
      >
        {/* Inner glow */}
        <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer"></div>
        
        {/* Text */}
        <span className="relative z-10 drop-shadow-sm">
          {item.name}
        </span>
        
        {/* Floating particles */}
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute top-0 left-1/2 w-1 h-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </button>
      
      {/* Reflection effect */}
      <div className="absolute inset-x-0 -bottom-6 h-4 bg-gradient-to-b from-emerald-400/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
    </div>
  );
};

const Header = ({ onCyberAwarenessClick }) => {
  const roles = [
    'Penetration Tester',
    'Cyber Security Engineer',
    'Cyber Security Researcher'
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'About Me', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certificates', href: '#certifications' },
    { name: 'Accolades', href: '#accolades' },
    { name: 'Skills', href: '#skills' },
    { name: 'Get in Touch', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-emerald-500/20">
        <div className="w-full px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Logo - Always in left corner */}
            <div className="flex-shrink-0 z-10">
              <div className="relative group">
                {/* Outer glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 rounded-full opacity-50 group-hover:opacity-75 transition-opacity duration-300 blur animate-pulse"></div>
                
                {/* Main logo */}
                <div className="relative w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300 border border-white/20">
                  <span className="text-black font-bold text-sm sm:text-lg drop-shadow">A</span>
                  
                  {/* Inner sparkle */}
                  <div className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full animate-ping"></div>
                </div>
              </div>
            </div>

            {/* Center spacer */}
            <div className="flex-1"></div>

            {/* Right side - Cyber Awareness + Menu Button */}
            <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0 z-10">
              {/* Cyber Awareness Button - Enhanced bubble style */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-50 group-hover:opacity-75 transition-opacity duration-300 blur animate-pulse"></div>
                
                <button
                  onClick={onCyberAwarenessClick}
                  className="relative px-2 py-1 sm:px-3 sm:py-2 lg:px-4 lg:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs sm:text-sm lg:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg border border-white/20 hover:shadow-purple-400/25"
                >
                  <span className="relative z-10">
                    <span className="hidden sm:inline">Cyber Awareness</span>
                    <span className="sm:hidden">Cyber Awareness</span>
                  </span>
                  
                  {/* Inner shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer"></div>
                </button>
              </div>

              {/* Menu Button - Bubble style */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-300 blur"></div>
                
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="relative p-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/30 hover:from-emerald-500/50 hover:to-cyan-500/50 hover:border-emerald-400/50 transition-all duration-300 transform hover:scale-110 backdrop-blur-sm shadow-lg"
                >
                  {isMenuOpen ? (
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 drop-shadow" />
                  ) : (
                    <div className="flex flex-col space-y-0.5">
                      <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse"></div>
                      <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dropdown Menu - Bubble Grid */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-b border-emerald-500/20">
            <div className="w-full px-3 sm:px-4 lg:px-6 py-6 sm:py-8">
              {/* Floating bubble background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-4 left-1/4 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute top-8 right-1/3 w-16 h-16 bg-cyan-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-6 left-1/2 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
              </div>
              
              <div className="relative z-10 flex flex-wrap gap-3 sm:gap-4 lg:gap-6 justify-center items-center">
                {navigationItems.map((item, index) => (
                  <BubbleNavItem
                    key={index}
                    item={item}
                    index={index}
                    onClick={() => scrollToSection(item.href)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Animated background grid */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite'
        }}
      ></div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute top-40 right-32 w-80 h-80 bg-cyan-500 rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-1/3 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      {/* Floating security icons */}
      <div className="absolute top-24 left-16 text-emerald-400 animate-bounce" style={{ animationDelay: '0s' }}>
        <Shield className="w-6 h-6 opacity-60" />
      </div>
      <div className="absolute top-32 right-20 text-cyan-400 animate-bounce" style={{ animationDelay: '1s' }}>
        <Terminal className="w-6 h-6 opacity-60" />
      </div>
      <div className="absolute bottom-40 left-24 text-blue-400 animate-bounce" style={{ animationDelay: '2s' }}>
        <Search className="w-6 h-6 opacity-60" />
      </div>
      <div className="absolute top-56 left-1/4 text-emerald-300 animate-bounce" style={{ animationDelay: '0.5s' }}>
        <Lock className="w-6 h-6 opacity-60" />
      </div>
      <div className="absolute bottom-56 right-1/4 text-cyan-300 animate-bounce" style={{ animationDelay: '1.5s' }}>
        <Eye className="w-6 h-6 opacity-60" />
      </div>
      <div className="absolute top-2/3 right-16 text-blue-300 animate-bounce" style={{ animationDelay: '2.5s' }}>
        <Cpu className="w-6 h-6 opacity-60" />
      </div>

      {/* Main content */}
      <div className="text-center z-10 px-4 max-w-6xl mx-auto mt-16 sm:mt-0">
        {/* Glowing border effect */}
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 rounded-lg blur opacity-25 animate-pulse"></div>
          <div className="relative bg-black/50 backdrop-blur-sm border border-emerald-500/30 rounded-lg p-4 sm:p-6 md:p-8 lg:p-12">
            
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl xl:text-9xl font-bold mb-4 sm:mb-6 md:mb-8">
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                AYYAPPAN ANANDAN
              </span>
            </h1>
            
            <div className="text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold text-gray-300 mb-4 sm:mb-6 md:mb-8 h-8 sm:h-10 md:h-12 flex items-center justify-center">
              <TypewriterText texts={roles} />
            </div>

            {/* Tagline with terminal styling */}
            <div className="bg-gray-900/80 border border-emerald-500/30 rounded-lg p-3 sm:p-4 font-mono">
              <div className="flex items-center mb-2">
                <div className="flex space-x-1 sm:space-x-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="ml-2 sm:ml-4 text-gray-400 text-xs sm:text-sm">security@terminal</span>
              </div>
              <div className="text-emerald-400 text-sm sm:text-lg md:text-xl tracking-wider">
                <span className="text-gray-400">$ echo "</span>
                <span>Think's like an attacker | Act's like a defender</span>
                <span className="text-gray-400">"</span>
                <span className="animate-pulse">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes bubble-float-0 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        @keyframes bubble-float-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(-1deg); }
        }
        
        @keyframes bubble-float-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        
        @keyframes bubble-float-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(-2deg); }
        }
        
        @keyframes bubble-float-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-9px) rotate(1.5deg); }
        }
        
        @keyframes bubble-float-5 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-11px) rotate(-1.5deg); }
        }
        
        @keyframes bubble-float-6 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-7px) rotate(2.5deg); }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </header>
  );
};

export default Header;