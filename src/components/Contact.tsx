import { Section } from './Section';
import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <Section id="contact" className="bg-gray-900 text-white">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-sm font-bold tracking-widest text-blue-400 uppercase mb-3">Contact</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-6">
            Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">incredible together.</span>
          </h3>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
            Whether you have a project in mind, need a technical consultation, or just want to say hi, I'm always open to discussing new opportunities.
          </p>

          <div className="space-y-6">
            <a href="mailto:hello@example.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-lg font-medium">hello@example.com</span>
            </a>
            <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </div>
              <span className="text-lg font-medium">linkedin.com/in/johndoe</span>
            </a>
            <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <Github className="w-5 h-5" />
              </div>
              <span className="text-lg font-medium">github.com/johndoe</span>
            </a>
          </div>
        </div>

        <div className="bg-gray-800 rounded-3xl p-8 md:p-10 border border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                required
                className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                required
                className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea 
                id="message" 
                rows={4}
                required
                className="w-full px-5 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting || isSubmitted}
              className="w-full inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : isSubmitted ? (
                "Message Sent!"
              ) : (
                <span className="flex items-center">
                  Send Message <Send className="ml-2 w-5 h-5" />
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}
