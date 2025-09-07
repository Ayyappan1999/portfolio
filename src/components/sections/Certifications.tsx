import React from 'react';
import { Shield, Award, CheckCircle, Calendar, ExternalLink } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      provider: 'OffSec',
      title: 'Offensive Security Certified Professional (OSCP)',
      validity: 'Aug 2025',
      status: 'Certified',
      logo: 'https://images.credly.com/size/220x220/images/ec81134d-e80b-4eb5-ae07-0eb8e1a60fcd/image.png',
      gradient: 'from-red-500 to-white-500',
      certificateUrl: 'https://credentials.offsec.com/c0b83547-ac30-4dba-a7f3-40a9e5887d8c#acc.o89EIDmV' // Replace with your actual URL
    },
    {
      provider: 'OffSec',
      title: 'Offensive Security Certified Professional Plus (OSCP+)',
      validity: 'Aug 2025 – Aug 2028',
      status: 'Active',
      logo: 'https://static.offsec.com/media/lms/credentials/OSCP%2B_Acclaim_Badge.svg',
      gradient: 'from-blue-500 to-red-500',
      certificateUrl: 'https://credentials.offsec.com/2f96ba19-97bc-4cb7-9fa7-db7c205c8bf0#acc.Gr2poT7Z' // Replace with your actual URL
    },
    {
      provider: 'APISEC University',
      title: 'APIsec Certified Practitioner',
      validity: 'May 2025',
      status: 'Certified',
      logo: 'https://images.credly.com/size/220x220/images/3457dada-1fd4-4c7a-a73b-da1a85832c76/blob',
      gradient: 'from-red-500 to-black-500',
      certificateUrl: 'https://www.credly.com/badges/e77a0196-eb3b-4348-b1b9-a32564729345' // Replace with your actual URL
    },
    {
      provider: 'EC-Council',
      title: 'Certified Ethical Hacker (CEH v12)',
      validity: 'May 2023 – May 2026',
      status: 'Active',
      logo: 'https://aspen.eccouncil.org/Content/Badges/CertifiedBadges/CEH_2E345519D3F7.png',
      gradient: 'from-blue-500 to-pink-500',
      certificateUrl: 'https://aspen.eccouncil.org/VerifyBadge?&type=certification&a=hqWJSSaxuLyKuc1QNwEK3WFNRdJEYAm50xRacp36o8c=' // Replace with your actual URL
    },
    {
      provider: 'eHack Academy',
      title: 'Certified Secure Computer User (CSCU)',
      validity: 'Lifetime',
      status: 'Certified',
      logo: 'https://images.credly.com/size/220x220/images/0ca5f542-fb5e-4a22-9b7a-c1a1ce4c3db7/image.png',
      gradient: 'from-red-500 to-black-500',
      certificateUrl: 'https://drive.proton.me/urls/ETAKHEKWF8#pUSCLDcRHk3h' // Replace with your actual URL
    },
    {
      provider: 'Diginique Techlabs',
      title: 'Python Programming Certificate',
      validity: 'Lifetime',
      status: 'Certified',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1869px-Python-logo-notext.svg.png',
      gradient: 'from-yellow-500 to-blue-500',
      certificateUrl: 'https://diginique.com/DT22020066/' // Replace with your actual URL
    },
    {
      provider: 'Nasscom IT-ITeS SSC',
      title: 'Security Analyst (Bronze Level)',
      validity: 'Lifetime',
      status: 'Certified',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/b4/NASSCOM_Logo.svg/1280px-NASSCOM_Logo.svg.png',
      gradient: 'from-purple-500 to-black-500',
      certificateUrl: 'https://drive.proton.me/urls/SEMV6P269W#yJS3IOiq8gM1' // Replace with your actual URL
    }
  ];

  const handleCertificateClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mb-6 animate-pulse">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {certifications.map((cert, index) => (
            <div key={index} className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative w-full max-w-sm">
              <div className="flex items-center justify-center mb-4">
                <div className={`w-16 h-16 bg-gradient-to-r ${cert.gradient} rounded-full p-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <img 
                    src={cert.logo} 
                    alt={`${cert.provider} logo`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.nextElementSibling!.classList.remove('hidden');
                    }}
                  />
                  <Shield className="w-full h-full text-white hidden" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>
                
                <div className="mb-3">
                  <span className="inline-block bg-gradient-to-r from-cyan-500 to-green-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                    {cert.provider}
                  </span>
                </div>

                <div className="flex items-center justify-center mb-3 text-gray-300">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm font-mono">{cert.validity}</span>
                </div>

                <div className="flex items-center justify-center space-x-3 relative z-10">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    <span className="text-green-400 text-sm font-semibold">{cert.status}</span>
                  </div>
                  
                  {cert.certificateUrl && (
                    <button
                      onClick={() => handleCertificateClick(cert.certificateUrl)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 hover:text-blue-300 transition-all duration-200 group/btn relative z-20"
                      title="View Certificate"
                    >
                      <ExternalLink size={12} className="group-hover/btn:scale-110 transition-transform" />
                      <span>View</span>
                    </button>
                  )}
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-green-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border border-yellow-500/20 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Award className="w-8 h-8 text-yellow-400 mr-3" />
              <h3 className="text-xl font-semibold text-white">Continuous Learning</h3>
            </div>
            <p className="text-gray-300">
              Committed to staying current with the latest security trends and methodologies through continuous certification 
              and professional development. Always pursuing advanced certifications and hands-on training to enhance expertise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;