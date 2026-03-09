import GlassCard from './GlassCard';
import { Code2, Palette, Zap, Users, Database, Cloud } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend Development",
      skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Next.js"]
    },
    {
      icon: Database,
      title: "Backend & APIs",
      skills: ["Node.js", "REST APIs", "Prisma", "MongoDB"]
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      skills: ["Azure", "Docker", "CI/CD"]
    },
    {
      icon: Zap,
      title: "AI & Automation",
      skills: ["GenAI"]
    },
    {
      icon: Palette,
      title: "Design & UX",
      skills: ["UI Design",  "Figma", "Accessibility", "Animation"]
    },
    {
      icon: Users,
      title: "Soft Skills",
      skills: ["Leadership", "Problem Solving", "Communication", "Agile", "Mentoring"]
    }
  ];

  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="mb-12">
        <h2 className="text-5xl font-bold tracking-tighter bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent mb-4">
          Skills & Expertise
        </h2>
        <p className="text-gray-500 text-sm">TECHNICAL & PROFESSIONAL COMPETENCIES</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <GlassCard key={index} className="p-8 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                  <Icon className="text-white/80" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-gray-300 hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
