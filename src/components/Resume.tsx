import { Section } from './Section';
import { Download, Briefcase, GraduationCap, Award } from 'lucide-react';

export function Resume() {
  const experiences = [
    {
      role: "Senior Frontend Engineer",
      company: "TechFlow Inc.",
      period: "2021 - Present",
      description: "Led the migration of a legacy monolithic application to a modern React/Next.js stack, improving performance by 60% and developer velocity by 30%."
    },
    {
      role: "Full-Stack Developer",
      company: "GrowthMetrics",
      period: "2018 - 2021",
      description: "Architected and built a scalable analytics dashboard serving over 10,000 daily active users using Node.js, React, and PostgreSQL."
    }
  ];

  const education = [
    {
      degree: "B.S. in Computer Science",
      institution: "University of Technology",
      period: "2014 - 2018",
      description: "Graduated with Honors. Specialized in Human-Computer Interaction and Distributed Systems."
    }
  ];

  return (
    <Section id="resume" className="bg-gray-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Experience</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          My Journey
        </h3>
        <p className="text-lg text-gray-600 mb-8">
          A brief overview of my professional experience and educational background.
        </p>
        <a 
          href="/resume.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
        >
          <Download className="mr-2 w-5 h-5" /> Download Full Resume
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
        {/* Experience Column */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <Briefcase className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900">Experience</h4>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:ml-[1.25rem] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative flex items-start group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-50 bg-blue-100 text-blue-600 shadow-sm shrink-0 z-10 mt-1">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-3rem)] ml-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                    <h5 className="font-bold text-gray-900 text-lg">{exp.role}</h5>
                    <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full whitespace-nowrap">{exp.period}</span>
                  </div>
                  <div className="text-gray-600 font-medium mb-3">{exp.company}</div>
                  <p className="text-gray-600 leading-relaxed text-sm">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900">Education</h4>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:ml-[1.25rem] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            {education.map((edu, idx) => (
              <div key={idx} className="relative flex items-start group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-50 bg-indigo-100 text-indigo-600 shadow-sm shrink-0 z-10 mt-1">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-3rem)] ml-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                    <h5 className="font-bold text-gray-900 text-lg">{edu.degree}</h5>
                    <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full whitespace-nowrap">{edu.period}</span>
                  </div>
                  <div className="text-gray-600 font-medium mb-3">{edu.institution}</div>
                  <p className="text-gray-600 leading-relaxed text-sm">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
