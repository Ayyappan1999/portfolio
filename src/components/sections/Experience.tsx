import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      type: 'Work Experience',
      items: [
        {
          company: 'BriskInfosec Technology',
          positions: [
            {
              title: 'Security Engineer',
              duration: 'Dec 2024 – Present',
              description: 'Security Engineer with expertise in securing diverse applications: web, mobile, API, and emerging LLM technologies. Focused on vulnerability mitigation and implementing robust defenses to protect critical assets.'
            },
            {
              title: 'Junior Security Engineer',
              duration: 'Dec 2023 – Dec 2024',
              description: 'Assisted in conducting penetration tests and vulnerability assessments for client environments, including web applications and APIs. Improved technical skills in tools like Burp Suite, Nmap, Nessus, and Metasploit, while developing a structured approach to security testing.'
            }
          ]
        }
      ]
    },
    {
      type: 'Internships',
      items: [
        {
          company: 'Cysec Security Pvt Ltd',
          positions: [
            {
              title: 'Trainee Security Consultant',
              duration: 'Jul 2021 – May 2022',
              description: 'Gained hands-on experience in security consulting, vulnerability assessment, and client communication while working on real-world security projects.'
            }
          ]
        },
        {
          company: 'Hackup Technology Pvt Ltd',
          positions: [
            {
              title: 'Summer Intern',
              duration: 'Apr 2020 – May 2020',
              description: 'Introduced to cybersecurity fundamentals, learned about security tools and methodologies, and participated in security awareness initiatives.'
            }
          ]
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full mb-6 animate-pulse">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        {experiences.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                {category.type}
              </span>
            </h3>

            <div className="space-y-8">
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 transform hover:scale-[1.02]">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full flex items-center justify-center mr-4">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-white">{item.company}</h4>
                      <div className="flex items-center text-gray-400 text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>Security Industry</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {item.positions.map((position, positionIndex) => (
                      <div key={positionIndex} className="border-l-4 border-gradient-to-b from-cyan-400 to-green-400 pl-6 ml-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                          <h5 className="text-lg font-semibold text-cyan-400">{position.title}</h5>
                          <div className="flex items-center text-gray-300">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span className="font-mono text-sm">{position.duration}</span>
                          </div>
                        </div>
                        <p className="text-gray-300 leading-relaxed">{position.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;