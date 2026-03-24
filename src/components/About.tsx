import { Section } from './Section';
import { Target, Zap, Trophy, Users } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "Product-Led Approach",
      description: "I don't just write code; I build solutions that solve real user problems and drive business metrics."
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: "Performance First",
      description: "Obsessed with Core Web Vitals, accessibility, and delivering sub-second load times."
    },
    {
      icon: <Trophy className="w-6 h-6 text-blue-600" />,
      title: "Proven Results",
      description: "Helped 3 startups reach their Series A funding through scalable MVP development."
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Team Player",
      description: "Experienced in leading agile teams, mentoring juniors, and bridging the gap between design and engineering."
    }
  ];

  return (
    <Section id="about" className="bg-gray-50">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
            Bridging the gap between <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">design and engineering.</span>
          </h3>
          
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              I started my journey as a designer before falling in love with code. This unique background allows me to not only build robust systems but also ensure they look and feel incredible to the end-user.
            </p>
            <p>
              Over the last 8 years, I've partnered with early-stage startups and established enterprises to architect scalable frontends, design resilient APIs, and optimize conversion funnels.
            </p>
            
            <div className="pt-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">My Unique Edge:</h4>
              <ul className="space-y-3">
                {[
                  "Deep understanding of UX/UI principles",
                  "Expertise in modern React ecosystems (Next.js, Vite)",
                  "Strong focus on web performance and accessibility",
                  "Ability to translate business goals into technical requirements"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center mr-3 mt-0.5">
                      <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {highlights.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
