import { Section } from './Section';
import { Quote, TrendingUp, Users, Award } from 'lucide-react';

export function SocialProof() {
  const testimonials = [
    {
      quote: "John is an exceptional developer. He didn't just build what we asked for; he improved our entire product strategy and delivered a platform that exceeded our expectations.",
      author: "Sarah Jenkins",
      role: "CTO, TechFlow Inc.",
      image: "https://i.pravatar.cc/150?img=32"
    },
    {
      quote: "Working with John was a game-changer for our startup. His focus on performance and user experience directly contributed to our 40% increase in conversion rates.",
      author: "Michael Chen",
      role: "Founder, GrowthMetrics",
      image: "https://i.pravatar.cc/150?img=11"
    }
  ];

  const metrics = [
    { icon: <TrendingUp className="w-8 h-8 text-blue-500" />, value: "40%", label: "Avg. Conversion Increase" },
    { icon: <Users className="w-8 h-8 text-blue-500" />, value: "50+", label: "Happy Clients" },
    { icon: <Award className="w-8 h-8 text-blue-500" />, value: "15+", label: "Awards Won" }
  ];

  return (
    <Section id="testimonials" className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Testimonials</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          What Clients Say
        </h3>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-20">
        {testimonials.map((testimonial, idx) => (
          <div key={idx} className="bg-gray-50 p-8 md:p-10 rounded-3xl relative">
            <Quote className="absolute top-8 right-8 w-12 h-12 text-blue-100" />
            <p className="text-xl text-gray-700 italic mb-8 relative z-10 leading-relaxed">
              "{testimonial.quote}"
            </p>
            <div className="flex items-center gap-4">
              <img 
                src={testimonial.image} 
                alt={testimonial.author} 
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-white text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-12">By the Numbers</h3>
        <div className="grid sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-blue-400/30">
          {metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center pt-8 sm:pt-0">
              <div className="mb-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                {metric.icon}
              </div>
              <div className="text-4xl md:text-5xl font-extrabold mb-2">{metric.value}</div>
              <div className="text-blue-100 font-medium uppercase tracking-wider text-sm">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
