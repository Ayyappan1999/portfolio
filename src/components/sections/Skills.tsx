import React from 'react';
import { Code, Shield, Network, Smartphone, Server, Zap, Terminal, Search } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Penetration Testing',
      icon: <Shield className="w-6 h-6" />,
      gradient: 'from-red-500 to-orange-500',
      skills: ['Web Applications Pentest', 'API Security Pentest', 'Network Pentest', 'Mobile Applications Pentest', 'Active Directory Pentest', 'Large Language Models (LLM) Pentest']
    },
    {
      title: 'Security Tools',
      icon: <Terminal className="w-6 h-6" />,
      gradient: 'from-green-500 to-emerald-500',
      skills: ['Nmap', 'Wireshark', 'OWASP ZAP', 'Burp Suite Pro', 'Metasploit Framework', 'Sqlmap']
    },
    {
      title: 'Advanced Tools',
      icon: <Code className="w-6 h-6" />,
      gradient: 'from-blue-500 to-indigo-500',
      skills: ['John the Ripper', 'Maltego', 'Nessus', 'BloodHound', 'Hydra', 'hashcat', 'ligolo']
    },    
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mb-6 animate-pulse">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/40 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.gradient} rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors">
                    <div className={`w-2 h-2 bg-gradient-to-r ${category.gradient} rounded-full mr-3`}></div>
                    <span className="text-gray-300 text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Expertise Summary */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8 border border-cyan-500/20 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Shield className="w-10 h-10 text-cyan-400 mr-4" />
              <h3 className="text-2xl font-semibold text-white">Security Expertise</h3>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed">
              Comprehensive expertise in offensive security methodologies, combining advanced penetration testing 
              techniques with cutting-edge security tools. Specialized in identifying complex vulnerabilities 
              across diverse technology stacks and providing actionable remediation strategies to enhance 
              organizational security posture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;