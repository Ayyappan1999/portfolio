import React from 'react';

const SplashPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Matrix-style digital rain background */}
      <div className="absolute inset-0 opacity-30">
        {/* Vertical lines mimicking code/matrix effect */}
        <div className="absolute top-0 left-1/6 w-px h-full bg-gradient-to-b from-transparent via-green-400 via-green-400 to-transparent animate-pulse"></div>
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-400 via-cyan-400 to-transparent animate-pulse delay-300"></div>
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-green-400 via-green-400 to-transparent animate-pulse delay-700"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-cyan-400 via-cyan-400 to-transparent animate-pulse delay-1000"></div>
        <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-green-400 via-green-400 to-transparent animate-pulse delay-500"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-400 via-cyan-400 to-transparent animate-pulse delay-800"></div>
        <div className="absolute top-0 left-5/6 w-px h-full bg-gradient-to-b from-transparent via-green-400 via-green-400 to-transparent animate-pulse delay-200"></div>
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `
          linear-gradient(rgba(0, 255, 255, 0.2) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 255, 0.2) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px'
      }}></div>

      {/* Floating tech particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
        <div className="absolute top-32 right-32 w-1 h-1 bg-cyan-400 animate-pulse"></div>
        <div className="absolute top-48 left-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 right-1/4 w-1 h-1 bg-cyan-400 animate-pulse delay-700"></div>
        <div className="absolute bottom-48 left-1/5 w-2 h-2 bg-green-400 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-1/2 right-20 w-1 h-1 bg-cyan-400 animate-pulse delay-300"></div>
      </div>

      {/* Binary code effect */}
      <div className="absolute inset-0 opacity-20 font-mono text-xs text-green-400">
        <div className="absolute top-10 left-10 animate-pulse">01001000</div>
        <div className="absolute top-20 right-20 animate-pulse delay-300">11010101</div>
        <div className="absolute bottom-20 left-16 animate-pulse delay-700">10110010</div>
        <div className="absolute bottom-32 right-16 animate-pulse delay-1000">01101110</div>
      </div>

      {/* Glowing center spotlight effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-60"></div>

      {/* Main content - single line name */}
      <div className="text-center z-10 relative">
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight mb-6">
          <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-green-500 bg-clip-text text-transparent drop-shadow-2xl">
            AYYAPPAN ANANDAN
          </span>
        </h1>
        <div className="text-green-400 text-sm md:text-base font-mono tracking-widest opacity-80 animate-pulse">
          INITIALIZING...
        </div>
      </div>
    </div>
  );
};

export default SplashPage;