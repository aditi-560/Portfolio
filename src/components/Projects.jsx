import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: "HR Harmony",
      image: "/HR-Harmony.png",
      description: "HR Harmony Hub is a full-stack web application designed to streamline HR operations in organizations by automating leave and attendance management. The system provides separate interfaces for employees and administrators, enabling efficient tracking, approval workflows, and reporting.",
      tags: ["React", "MongoDB", "NodeJS"],
      liveUrl: "https://hr-project-three.vercel.app/",
      githubUrl: "https://github.com/aditi-560/HR-project"
    },
    {
      title: "Study AI",
      image: "/Study-AI.png",
      description: "A modern, AI-powered study assistant web application specifically designed to help students with their studies. Features include homework help, concept explanations, study plans, practice problems, and more.",
      tags: ["GenAI", "Tokens"],
      liveUrl: "https://study-ai-vert.vercel.app/",
      githubUrl: "https://github.com/aditi-560/Study-AI"
    },
    {
      title: "Vendor Setu",
      image: "/Vendor-Setu.png",
      description: " Vendor Setu is a role-based web application designed to digitize railway vendor license issuance, renewal, and management. Currently Not deployed",
      tags: ["NextJS", "Prisma ORM", "SQL"],
      liveUrl: "https://github.com/kalviumcommunity/VendorSaathi",
      githubUrl: "https://github.com/kalviumcommunity/VendorSaathi"
    },
  ];

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 mb-32">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-5xl font-bold tracking-tighter bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-500 text-sm">/ {projects.length.toString().padStart(2, '0')} SELECTED PROJECTS</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
