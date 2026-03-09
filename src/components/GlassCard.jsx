const GlassCard = ({ children, className = "" }) => (
  <div className={`bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-[24px] transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] ${className}`}>
    {children}
  </div>
);

export default GlassCard;
