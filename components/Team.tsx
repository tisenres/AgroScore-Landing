
import React from 'react';
import { TeamMember } from '../types';
import { Linkedin, Github } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

// Using high-quality unsplash images as placeholders for the team members
const teamMembers: TeamMember[] = [
  {
    name: "Fayzullo Lutpillaev",
    role: "Product Owner",
    skills: "AgriFinTech, Strategy, Finance",
    // Professional man placeholder
    image: "https://media.licdn.com/dms/image/v2/D4D03AQE2swv--sojOw/profile-displayphoto-scale_400_400/B4DZp8LIaEHsAg-/0/1763019893356?e=1766016000&v=beta&t=AMm1ddS3K2l6Pyr2utXft3yJVOLsyV0Kmhn-ZgQuhHk",
    linkedin: "https://www.linkedin.com/in/fayzullo-lutpillayev-892923258/"
  },
  {
    name: "Ikhiyor Sodikov",
    role: "Product & Project Manager",
    skills: "Agile, B2B, Communications",
    image: "https://media.licdn.com/dms/image/v2/D4D03AQHEi4IuGMuBaQ/profile-displayphoto-shrink_400_400/B4DZQbd56fHcAg-/0/1735627612607?e=1766016000&v=beta&t=GpXtogYmMesalIzkZXJnxLe0LlbWS5RJ6x0diy603kI",
    linkedin: "https://www.linkedin.com/in/ikhtiyorsodikov/"
  },
  {
    name: "Khabibullo Abduvakhidov",
    role: "Fullstack & AI Engineer",
    skills: "Python, React, Geo-API",
    image: "https://media.licdn.com/dms/image/v2/D4D03AQEs7nlBvtlahA/profile-displayphoto-shrink_400_400/B4DZOCLVfLHcAg-/0/1733055830581?e=1766016000&v=beta&t=SEhxofBSpriYJzNaVAgBE821ZuNx68JDHFmGCTwIt9c",
    linkedin: "https://www.linkedin.com/in/khabibullo-abduvakhidov-62576a215/"
  },
  {
    name: "Anastasiia Shaposhnikova",
    role: "Technical Lead",
    skills: "AI Engineering, ML (LightGBM), XAI (SHAP), Cloud",
    // Professional woman placeholder
    image: "https://media.licdn.com/dms/image/v2/D4D03AQF00sn42zgZqA/profile-displayphoto-shrink_400_400/B4DZVrntKsG4Ag-/0/1741267326152?e=1766016000&v=beta&t=GWIEXP9q4Lzfv7IZX3aKpeqkkPGMsIrEdovdHTAbSRA",
    linkedin: "https://www.linkedin.com/in/tisenres/"
  },
];

const Team: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="text-[#228B22] font-semibold tracking-wider uppercase text-sm">{t('team.badge')}</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 text-[#121212]">
            {t('team.title')}
          </h2>
          <p className="text-gray-500 mt-4">
             {t('team.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="t-card p-6 border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-24 h-24 bg-gray-100 rounded-full mb-6 mx-auto overflow-hidden relative border-2 border-white shadow-md">
                 <img 
                   src={member.image || `https://picsum.photos/seed/${member.name.replace(/\s/g, '')}/200`} 
                   alt={member.name}
                   className="w-full h-full object-cover transition-all duration-500"
                 />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-lg text-[#121212] mb-1">{member.name}</h3>
                <p className="text-[#228B22] font-medium text-sm mb-3">{member.role}</p>
                <div className="h-px w-10 bg-gray-200 mx-auto mb-3"></div>
                <p className="text-gray-500 text-xs leading-relaxed">{member.skills}</p>
              </div>
              <div className="mt-6 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                {member.linkedin ? (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0077b5] transition-colors">
                    <Linkedin size={20} />
                  </a>
                ) : (
                  <button className="text-gray-400 hover:text-[#0077b5] cursor-default"><Linkedin size={20} /></button>
                )}
                <button className="text-gray-400 hover:text-[#333] cursor-default"><Github size={20} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
