const Header = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
          <span className="text-black font-bold text-xs">AS</span>
        </div>
        <span className="font-semibold tracking-tight text-lg">Aditi Singh</span>
      </div>
      
      <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-400">
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        <a 
          href="https://docs.google.com/document/d/1Mgeo-7qSY1f4v7L8xF-Dck7pa9zWl_pY/edit?usp=sharing&ouid=104615417388244830315&rtpof=true&sd=true"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition-all active:scale-95"
        >
          View Resume
        </a>
      </div>
    </nav>
  );
};

export default Header;
