import GlassCard from './GlassCard';
import { ArrowRight, Sparkles, Code2, Rocket } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      label: "Specialization",
      items: ["Team Collaboration", "Full-Stack development", "Scalable web platforms"]
    },
    {
      icon: Rocket,
      label: "Tech Stack",
      items: ["MERN STACK", "JAVA programming language"]
    },
    {
      icon: Sparkles,
      label: "Database",
      items: ["MongoDB", "SQl"]
    }
  ];

  return (
    <section id="about" className="max-w-7xl mx-auto px-6 mb-32">
      {/* Section Header */}
      <div className="mb-16">
        <div className="inline-block mb-4">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
            / WHO I AM
          </span>
        </div>
        <h2 className="text-5xl md:text-6xl font-bold tracking-tighter bg-gradient-to-br from-white via-white to-gray-500 bg-clip-text text-transparent">
          About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Card */}
        <div className="lg:col-span-7">
          <GlassCard className="p-8 md:p-10 group hover:bg-white/[0.06] transition-all duration-500">
            <div className="space-y-8">
              {/* Introduction */}
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                  Introduction
                </h3>
                <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl">
                  I'm a passionate software developer who transforms complex problems into elegant, 
                  scalable solutions. My journey combines technical expertise with a deep focus on 
                  <span className="text-white font-medium"> user experience</span> and 
                  <span className="text-white font-medium">optimized code</span>.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-white/0 via-white/10 to-white/0" />

              {/* Current Focus */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-pulse" />
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Currently Exploring
                  </span>
                </div>
                <p className="text-base text-gray-400 leading-relaxed max-w-2xl">
                  Python Programming Language and LLMs.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-white/0 via-white/10 to-white/0" />

              {/* Personal Touch */}
              <div className="space-y-4">
                <p className="text-base text-gray-400 leading-relaxed max-w-2xl">
                  Beyond coding, my soft skills includes great team collaborations and punctuality
                  <span className="text-white font-medium"> meeting deadlines</span> and create 
                  meaningful connections.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#projects" 
                  className="group/btn inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold text-sm hover:bg-gray-100 transition-all duration-300 active:scale-95 shadow-lg shadow-white/10"
                >
                  View My Work
                  <ArrowRight size={16} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </a>
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-full font-semibold text-sm border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
                >
                  Let's Connect
                </a>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Highlights Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <GlassCard 
                key={index} 
                className="p-6 hover:bg-white/[0.06] transition-all duration-500 group/card"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover/card:bg-white/10 transition-colors">
                    <Icon size={20} className="text-white/80" />
                  </div>
                  <div className="space-y-3 flex-1">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      {highlight.label}
                    </h4>
                    <ul className="space-y-2">
                      {highlight.items.map((item, idx) => (
                        <li 
                          key={idx} 
                          className="flex items-start gap-2 text-sm text-gray-400 leading-relaxed"
                        >
                          <span className="text-white/40 mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            );
          })}

          
        </div>
      </div>
    </section>
  );
};

export default About;
