import React from 'react';
import { Mail, Linkedin, Github, Twitter, ExternalLink, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const contactLinks = [
    {
      name: 'Email',
      icon: <Mail className="w-6 h-6" />,
      gradient: 'from-red-500 to-pink-500',
      href: 'mailto:ayyappan.anandan@proton.me',
      username: 'ayyappan.anandan@proton.me',
      description: 'Get in touch for professional inquiries'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-6 h-6" />,
      gradient: 'from-blue-600 to-blue-400',
      href: 'https://www.linkedin.com/in/ayyappan-anandan/',
      username: 'ayyappan-anandan',
      description: 'Connect on LinkedIn'
    },
    {
      name: 'GitHub',
      icon: <Github className="w-6 h-6" />,
      gradient: 'from-gray-700 to-gray-500',
      href: 'https://github.com/Ayyappan1999',
      username: '@Ayyappan1999',
      description: 'Explore my security content & research here'
    },
    {
      name: 'Twitter (X)',
      icon: <Twitter className="w-6 h-6" />,
      gradient: 'from-sky-500 to-blue-500',
      href: 'https://x.com/Ayyappan_1999',
      username: '@Ayyappan_1999',
      description: 'Follow for security insights & updates'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 left-32 text-cyan-400 animate-float">
          <MessageCircle className="w-32 h-32" />
        </div>
        <div className="absolute bottom-32 right-32 text-green-400 animate-float animation-delay-2000">
          <Mail className="w-28 h-28" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full mb-6 animate-pulse">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full"></div>
          <p className="text-gray-300 text-lg mt-6 max-w-2xl mx-auto">
            Always open to collaboration and new opportunities — let's connect!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${link.gradient} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {link.icon}
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {link.name}
                </h3>
                
                <p className="text-gray-400 text-sm mb-3 font-mono">
                  {link.username}
                </p>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {link.description}
                </p>

                <div className="flex items-center text-cyan-400 group-hover:text-green-400 transition-colors">
                  <span className="text-sm font-medium">Connect</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Hover overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}></div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8 border border-cyan-500/20 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <MessageCircle className="w-8 h-8 text-cyan-400 mr-3" />
              <h3 className="text-2xl font-semibold text-white">Let's Collaborate</h3>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Always open to exchanging ideas, sharing knowledge, and discussing the latest in cybersecurity and technology.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-cyan-900/30 text-cyan-400 rounded-full text-sm border border-cyan-500/20">
                Knowledge Sharing
              </span>
              <span className="px-4 py-2 bg-green-900/30 text-green-400 rounded-full text-sm border border-green-500/20">
                Penetration Testing
              </span>
              <span className="px-4 py-2 bg-purple-900/30 text-purple-400 rounded-full text-sm border border-purple-500/20">
                Research Collaboration
              </span>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-20 pt-8 border-t border-gray-700">
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">
              <strong>Copyright ©2025 All Rights Reserved by <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">Ayyappan</span></strong>
            </p>
            <p className="text-gray-500 text-xs">
              Developed by <strong>BOLT</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;