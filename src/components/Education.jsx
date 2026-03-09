import GlassCard from './GlassCard';
import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology (CSE) Kalvium",
      institution: "JECRC University",
      year: "2024 - 2028",
      description: "Current CGPA: 9.7"
    },
    {
      degree: "Higher Secondary",
      institution: "ST. Angela Sophia School",
      year: "2023 - 2024",
      description: "Completed my 12th"
    }
  ];

  const experience = [
    
    {
      title: "Software Developer Intern",
      company: "AI MILLS",
      period: "Nov 2025 - Feb 2026"
    },
    {
      title: "Technical Head",
      company: "Coding Ninjas (Technical Club in JECRC University)",
      period: "2024 - 2025"
    }
  ];

  return (
    <section id="education" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="mb-12">
        <h2 className="text-5xl font-bold tracking-tighter bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent mb-4">
          Education & Experience
        </h2>
        <p className="text-gray-500 text-sm">/ ACADEMIC BACKGROUND & PROFESSIONAL EXPERIENCE</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
              <GraduationCap className="text-white/80" size={24} />
            </div>
            <h3 className="text-2xl font-bold">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="border-l-2 border-white/10 pl-6 pb-6 last:pb-0">
                <h4 className="text-lg font-bold text-white mb-1">{edu.degree}</h4>
                <p className="text-gray-400 text-sm mb-2">{edu.institution}</p>
                <p className="text-gray-500 text-xs font-mono mb-2">{edu.year}</p>
                <p className="text-gray-400 text-sm">{edu.description}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
              <Award className="text-white/80" size={24} />
            </div>
            <h3 className="text-2xl font-bold">Experience</h3>
          </div>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="border-l-2 border-white/10 pl-6 pb-6 last:pb-0">
                <h4 className="text-lg font-bold text-white mb-1">{exp.title}</h4>
                <p className="text-gray-400 text-sm mb-2">{exp.company}</p>
                <p className="text-gray-500 text-xs font-mono">{exp.period}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default Education;
