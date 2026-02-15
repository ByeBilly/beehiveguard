
import React from 'react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    location: "Portland, OR",
    quote: "I was losing a hive every season to beetles until I found BeehiveGuard. Now I just check the material every few weeks and swap it out. My honey is cleaner and my bees are happier.",
    rating: 5,
    role: "Hobbyist Beekeeper"
  },
  {
    name: "Marcus Thorne",
    location: "Queensland, AU",
    quote: "Commercial beekeeping is tough enough without pests. This entrapment material is the first thing I've found that actually works at scale without messy oils or chemicals.",
    rating: 5,
    role: "Commercial Apiarist"
  },
  {
    name: "Dr. Elena Rossi",
    location: "Siena, IT",
    quote: "An elegant, physical solution to a biological problem. It respects the ecosystem of the hive while targeting the invasive beetles perfectly.",
    rating: 5,
    role: "Agricultural Researcher"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-stone-900 mb-4">Trusted by Keepers Everywhere</h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            Join thousands of satisfied customers who have made the switch to a chemical-free defense system.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-stone-50 p-8 rounded-3xl border border-stone-100 hover:shadow-lg transition-all duration-300">
              <div className="flex text-amber-400 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-stone-700 italic mb-6 leading-relaxed">"{t.quote}"</p>
              <div>
                <p className="font-bold text-stone-900">{t.name}</p>
                <div className="flex items-center text-sm text-stone-500">
                  <span>{t.role}</span>
                  <span className="mx-2 text-stone-300">•</span>
                  <span>{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
