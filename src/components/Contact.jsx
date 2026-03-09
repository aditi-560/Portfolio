import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import GlassCard from './GlassCard';

const Contact = () => {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="mb-12">
        <h2 className="text-5xl font-bold tracking-tighter bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent mb-4">
          Let's Connect
        </h2>
        <p className="text-gray-500 text-sm">/ GET IN TOUCH</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-10">
          <h3 className="text-3xl font-bold mb-6">Send me an E-mail</h3>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
           <b>(Currently in production)</b> 
          </p>
          <a 
            href="mailto:hello@criticaldeveloper.com"
            className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all active:scale-95"
          >
            <Mail size={20} />
            Send me an email
          </a>
        </GlassCard>

        <GlassCard className="p-10">
          <h3 className="text-3xl font-bold mb-6">Find me online</h3>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            Connect with me on social media and professional networks. I share insights about development, AI, and technology.
          </p>
          <div className="space-y-4">
            <a 
              href="https://www.linkedin.com/in/aditi560/" 
              className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
            >
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 transition-all">
                <Linkedin size={20} className="text-white" />
              </div>
              <span className="text-white font-medium">LinkedIn</span>
            </a>
            <a 
              href="https://github.com/aditi-560" 
              className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
            >
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 transition-all">
                <Github size={20} className="text-white" />
              </div>
              <span className="text-white font-medium">GitHub</span>
            </a>
            
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default Contact;
