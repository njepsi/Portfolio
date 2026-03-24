import { Section } from './Section';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: "FinTech Dashboard",
      description: "A comprehensive financial dashboard for a B2B SaaS platform.",
      problem: "Users were struggling to understand their financial data due to a cluttered interface and slow load times.",
      solution: "Redesigned the entire dashboard using React, Tailwind CSS, and Recharts. Implemented server-side rendering with Next.js for faster initial loads.",
      result: "Increased user engagement by 40% and reduced page load times by 2.5 seconds.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "E-Commerce Platform",
      description: "A high-performance e-commerce storefront for a boutique clothing brand.",
      problem: "The client's previous Shopify store was slow, difficult to customize, and had a poor mobile experience.",
      solution: "Built a custom headless e-commerce solution using Shopify Storefront API, React, and Framer Motion for smooth transitions.",
      result: "Boosted mobile conversion rates by 25% and achieved a 98/100 Lighthouse performance score.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      tech: ["React", "Shopify API", "Framer Motion", "Vite"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "AI Content Generator",
      description: "A web application that leverages AI to generate marketing copy.",
      problem: "Marketing teams needed a faster way to generate high-quality copy for social media and blogs.",
      solution: "Developed a full-stack application integrating the Gemini API, with a clean, intuitive interface for managing prompts and outputs.",
      result: "Acquired 500+ active users in the first month and saved marketing teams an average of 10 hours per week.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      tech: ["React", "Node.js", "Gemini API", "Tailwind CSS"],
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <Section id="projects" className="bg-gray-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Portfolio</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          Featured Work
        </h3>
        <p className="text-lg text-gray-600">
          A selection of my recent projects. I focus on building scalable, performant, and user-centric applications.
        </p>
      </div>

      <div className="space-y-24">
        {projects.map((project, idx) => (
          <div key={idx} className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
            
            {/* Image Side */}
            <div className={`relative group rounded-2xl overflow-hidden shadow-2xl ${idx % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
              <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover aspect-[4/3] transform group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content Side */}
            <div className={`space-y-8 ${idx % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
              <div>
                <h4 className="text-3xl font-extrabold text-gray-900 mb-4">{project.title}</h4>
                <p className="text-xl text-gray-600 font-medium">{project.description}</p>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h5 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-2">Problem</h5>
                  <p className="text-gray-700">{project.problem}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h5 className="text-sm font-bold text-blue-500 uppercase tracking-wider mb-2">Solution</h5>
                  <p className="text-gray-700">{project.solution}</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-sm">
                  <h5 className="text-sm font-bold text-green-600 uppercase tracking-wider mb-2">Result</h5>
                  <p className="text-gray-900 font-medium">{project.result}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech, tIdx) => (
                  <span key={tIdx} className="px-4 py-2 bg-gray-100 text-gray-800 text-sm font-semibold rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-4">
                <a 
                  href={project.liveLink} 
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
                >
                  View Live <ExternalLink className="ml-2 w-4 h-4" />
                </a>
                <a 
                  href={project.githubLink} 
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-bold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
                >
                  Source Code <Github className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
