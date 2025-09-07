import React from 'react';
import { User, Code, Shield, Target, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-cyan-400 animate-float">
          <Shield className="w-32 h-32" />
        </div>
        <div className="absolute bottom-20 right-20 text-green-400 animate-float animation-delay-2000">
          <Code className="w-24 h-24" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full mb-6 animate-pulse">
            <User className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a dedicated and results-driven Cyber Security Engineer with experience in penetration testing, vulnerability assessment, and security research. My passion lies in identifying and mitigating complex security vulnerabilities across web applications, APIs, networks, and mobile platforms.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              With a strong foundation in ethical hacking methodologies and advanced security tools, I have successfully conducted numerous security assessments for diverse organizations, helping them strengthen their security posture and protect critical assets.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Currently, I’m working as a Security Engineer at BriskInfosec Technology & Consulting Pvt Ltd, contributing to projects that enhance resilience against evolving cyber threats.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Cybersecurity keeps evolving, and that’s what excites me the most. I make it a habit to keep learning and experimenting with new techniques. I’ve completed the OSCP certification to strengthen my foundation and continue to grow my skills. Beyond just personal growth, I enjoy contributing back to the community through research, sharing knowledge, and responsibly disclosing vulnerabilities to help make systems safer for everyone.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 text-cyan-400 mr-3" />
                <h3 className="text-xl font-semibold text-white">Mission</h3>
              </div>
              <p className="text-gray-300">Securing digital assets through comprehensive penetration testing and proactive security measures.</p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-4">
                <Zap className="w-8 h-8 text-green-400 mr-3" />
                <h3 className="text-xl font-semibold text-white">Vision</h3>
              </div>
              <p className="text-gray-300">Contributing to a safer digital world through innovative security research and ethical hacking practices.</p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-purple-400 mr-3" />
                <h3 className="text-xl font-semibold text-white">Values</h3>
              </div>
              <p className="text-gray-300">Guided by integrity, driven by learning, and committed to responsible disclosure in every security challenge.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;