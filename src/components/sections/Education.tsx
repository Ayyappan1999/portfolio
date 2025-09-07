import React from 'react';
import { GraduationCap, Award, Star } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 right-32 text-purple-400 animate-float">
          <GraduationCap className="w-40 h-40" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mb-6 animate-pulse">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-[1.02] shadow-2xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
              </div>

              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white mb-2 md:mb-0">VIT University</h3>
                  <div className="flex items-center">
                    <Award className="w-5 h-5 text-yellow-400 mr-2" />
                    <span className="text-yellow-400 font-semibold text-lg">Grade: 8.23</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    Master of Technology (MTech) - Software Engineering
                  </h4>
                  <div className="flex items-center text-gray-300">
                    <span className="font-mono">Aug 2017 – May 2022</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-cyan-500/20">
                    <div className="flex items-center mb-2">
                      <Star className="w-5 h-5 text-cyan-400 mr-2" />
                      <span className="text-cyan-400 font-semibold">Specialization</span>
                    </div>
                    <p className="text-gray-300">Software Engineering with a focus on robust and scalable software development practices.</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 border border-purple-500/20">
                    <div className="flex items-center mb-2">
                      <Star className="w-5 h-5 text-purple-400 mr-2" />
                      <span className="text-purple-400 font-semibold">Key Areas</span>
                    </div>
                    <p className="text-gray-300">Software Architecture, System Design, and Self-Taught in Cybersecurity Fundamentals.</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-purple-900/20 to-cyan-900/20 rounded-lg border border-purple-500/20">
                  <div className="flex items-center mb-2">
                    <Award className="w-5 h-5 text-yellow-400 mr-2" />
                    <span className="text-white font-semibold">Academic Excellence</span>
                  </div>
                  <p className="text-gray-300">
                    Maintained consistent academic performance with a strong foundation in computer science principles, 
                    software engineering methodologies, and cybersecurity fundamentals that directly contribute to my 
                    current expertise in security engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;