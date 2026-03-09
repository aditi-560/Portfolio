import { ExternalLink, Github } from 'lucide-react';
import GlassCard from './GlassCard';

const ProjectCard = ({ title, description, tags, variant, image, liveUrl, githubUrl }) => {
  return (
    <GlassCard className="overflow-hidden group hover:scale-[1.02] transition-transform">
      <div className="h-64 bg-zinc-900/50 flex items-center justify-center border-b border-white/5 relative overflow-hidden">
        {image ? (
          <>
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </>
        ) : (
          <>
            {variant === 'latency' && (
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
            )}
            {variant === 'bun' && (
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            )}
            {variant === 'design' && (
              <div className="relative">
                <div className="w-24 h-24 border border-white/5 rounded-lg rotate-12" />
                <div className="absolute inset-0 w-24 h-24 border border-white/10 rounded-lg -rotate-12" />
              </div>
            )}
            <span className="z-10 text-gray-600 font-mono text-sm tracking-tighter opacity-50">{title} UI</span>
          </>
        )}
      </div>
      <div className="p-6">
        <h4 className="text-xl font-bold mb-2 text-white">{title}</h4>
        <p className="text-gray-500 text-sm mb-4 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map(tag => (
            <span key={tag} className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-gray-400">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3 pt-4 border-t border-white/5">
          {liveUrl && (
            <a 
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
          {githubUrl && (
            <a 
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <Github size={14} /> Source Code
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  );
};

export default ProjectCard;
