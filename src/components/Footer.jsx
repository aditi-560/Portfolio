const Footer = () => {
  return (
    <footer className="max-w-7xl mx-auto px-6 pb-12 pt-20 border-t border-white/5">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-gray-500 text-sm">
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white cursor-pointer transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white cursor-pointer transition-colors">GitHub</a>
          <a href="#" className="hover:text-white cursor-pointer transition-colors">Twitter</a>
          <a href="#" className="hover:text-white cursor-pointer transition-colors">Instagram</a>
        </div>
        <div className="font-mono text-[10px] tracking-widest uppercase">
          © {new Date().getFullYear()} CRITICALDEVELOPER — ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
};

export default Footer;
