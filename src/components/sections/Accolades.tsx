import React from 'react';
import { Trophy, Star, Award, Heart } from 'lucide-react';

const Accolades = () => {
  const accolades = [
    {
      category: 'VIT University',
      icon: <Star className="w-6 h-6" />,
      gradient: 'from-purple-500 to-indigo-500',
      achievements: [
        {
          title: 'Letter of Appreciation - Software Development Cell',
          description: 'Acknowledged by VIT University for ethical vulnerability disclosure in their VTOP portal, helping strengthen the security of the institutions core academic management platform.',
          impact: 'Enhanced security for students and faculty portal'
        },
        {
          title: 'Appreciation from Centre for Technical Support',
          description: 'Acknowledged for identifying and helping fix critical security issues in various institutional portals, demonstrating commitment to educational cybersecurity.',
          impact: 'Secured multiple institutional portals.'
        }
      ]
    },
    {
      category: 'BriskInfosec Technology',
      icon: <Heart className="w-6 h-6" />,
      gradient: 'from-green-500 to-emerald-500',
      achievements: [
        {
          title: 'Collaborative Spirit Award',
          description: 'Awarded for exceptional teamwork, dedication, and outstanding client engagement throughout security assessment projects, demonstrating leadership and collaborative excellence.',
          impact: 'Recognized for professional excellence and team contribution'
        }
      ]
    }
  ];

  return (
    <section id="accolades" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-yellow-400 animate-bounce">
          <Trophy className="w-32 h-32" />
        </div>
        <div className="absolute bottom-20 right-20 text-purple-400 animate-pulse">
          <Award className="w-28 h-28" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-500 to-purple-500 rounded-full mb-6 animate-pulse">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-purple-400 bg-clip-text text-transparent">Accolades</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-12">
          {accolades.map((category, categoryIndex) => (
            <div key={categoryIndex} className="group">
              <div className="text-center mb-8">
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${category.gradient} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  <span className={`bg-gradient-to-r ${category.gradient.replace('from-', 'from-').replace('to-', 'to-')} bg-clip-text text-transparent`}>
                    {category.category}
                  </span>
                </h3>
              </div>

              <div className={`grid grid-cols-1 gap-8 ${category.achievements.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-2xl mx-auto'}`}>
                {category.achievements.map((achievement, achievementIndex) => (
                  <div key={achievementIndex} className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-opacity-60 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl`} 
                       style={{borderColor: category.gradient.includes('purple') ? '#a855f7' : '#22c55e'}}>
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 bg-gradient-to-r ${category.gradient} rounded-full flex items-center justify-center shadow-lg`}>
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      
                      <div className="flex-grow">
                        <h4 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                          {achievement.title}
                        </h4>
                        
                        <p className="text-gray-300 leading-relaxed mb-4">
                          {achievement.description}
                        </p>

                        <div className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${category.gradient} bg-opacity-20 rounded-full border border-opacity-30`}
                             style={{borderColor: category.gradient.includes('purple') ? '#a855f7' : '#22c55e'}}>
                          <Star className="w-4 h-4 mr-2 text-yellow-400" />
                          <span className="text-sm font-medium text-gray-200">{achievement.impact}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border border-yellow-500/20 max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Trophy className="w-8 h-8 text-yellow-400 mr-3" />
              <h3 className="text-xl font-semibold text-white">Recognition Philosophy</h3>
            </div>
            <p className="text-gray-300">
              These accolades reflect my commitment to responsible security research, collaborative teamwork, 
              and dedication to improving cybersecurity standards across academic and professional environments. 
              Each recognition represents not just personal achievement, but contribution to a safer digital ecosystem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accolades;