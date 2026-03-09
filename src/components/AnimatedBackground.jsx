import { useMemo } from 'react';

const AnimatedBackground = () => {
  const lines = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 5 + Math.random() * 10,
      delay: Math.random() * -10,
      opacity: 0.05 + Math.random() * 0.15,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1a1a1a,#0a0a0a)]" />
      
      {lines.map((line) => (
        <div
          key={line.id}
          className="absolute w-[1px] h-[100px] bg-gradient-to-b from-transparent via-white/20 to-transparent animate-fall"
          style={{
            left: `${line.left}%`,
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
            opacity: line.opacity,
          }}
        />
      ))}

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-200px); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(120vh); opacity: 0; }
        }
        .animate-fall {
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
