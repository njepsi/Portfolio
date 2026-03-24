import { Section } from './Section';
import { Code2, Database, Wrench, Layout, Server, Cpu } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Layout className="w-6 h-6 text-blue-600" />,
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Framer Motion", level: 80 },
        { name: "HTML5 / CSS3", level: 98 },
      ]
    },
    {
      title: "Backend & APIs",
      icon: <Server className="w-6 h-6 text-blue-600" />,
      skills: [
        { name: "Node.js / Express", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "GraphQL", level: 75 },
        { name: "Firebase / Supabase", level: 85 },
        { name: "RESTful APIs", level: 90 },
      ]
    },
    {
      title: "Tools & DevOps",
      icon: <Wrench className="w-6 h-6 text-blue-600" />,
      skills: [
        { name: "Git / GitHub", level: 90 },
        { name: "Docker", level: 70 },
        { name: "Vercel / Netlify", level: 95 },
        { name: "Figma", level: 85 },
        { name: "Jest / Testing Library", level: 80 },
      ]
    }
  ];

  return (
    <Section id="skills" className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Expertise</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          Technical Arsenal
        </h3>
        <p className="text-lg text-gray-600">
          I specialize in building fast, accessible, and scalable web applications using modern technologies. My core strength lies in the React ecosystem.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                {category.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900">{category.title}</h4>
            </div>
            
            <div className="space-y-6">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-800">{skill.name}</span>
                    <span className="text-sm font-bold text-blue-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
