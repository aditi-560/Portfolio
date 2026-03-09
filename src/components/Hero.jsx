import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = ["web experiences", "AI integrations", "expressive UI"];

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="text-center mt-24 mb-32 px-4">
      <h1 className="hero-title text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
        <span className="block text-white">Building</span>
        <span className="bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent transition-all duration-700 block">
          {titles[titleIndex]}
        </span>
      </h1>
      <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-12">
        Software development expert specializing in quality, user experience, and delivery timelines in the age of automation.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <a 
          href="#projects" 
          className="bg-white text-black text-sm px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-all active:scale-95"
        >
          Explore My Projects
        </a>
        <a 
          href="#contact" 
          className="text-white text-sm px-6 py-3 hover:text-gray-300 transition-colors flex items-center gap-2 border border-white/20 rounded-full hover:border-white/40"
        >
          Let's Connect <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
