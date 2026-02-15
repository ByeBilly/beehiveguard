
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider mb-6">
            Eco-Friendly Solution
          </span>
          <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-6 text-stone-900">
            Keep Your Bees Safe, <span className="text-amber-600 italic">Naturally.</span>
          </h1>
          <p className="text-xl text-stone-600 mb-10 leading-relaxed max-w-lg">
            BeehiveGuard captures destructive hive beetles before they enter your hive. Protect your colony without harmful chemicals.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:-translate-y-1"
            >
              Get BeehiveGuard
            </button>
            <button 
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white border-2 border-stone-200 hover:border-amber-500 text-stone-700 rounded-xl font-bold text-lg transition-all"
            >
              Learn More
            </button>
          </div>
          
          <div className="mt-12 flex items-center space-x-8 opacity-75">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-stone-800">100%</span>
              <span className="text-sm text-stone-500">Non-Toxic</span>
            </div>
            <div className="w-px h-10 bg-stone-300"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-stone-800">20</span>
              <span className="text-sm text-stone-500">Pieces Included</span>
            </div>
            <div className="w-px h-10 bg-stone-300"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-stone-800">Easy</span>
              <span className="text-sm text-stone-500">To Use</span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="bg-gradient-to-tr from-amber-200 to-yellow-100 rounded-3xl p-4 shadow-2xl relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1587334274328-64186a80aeee?q=80&w=800&auto=format&fit=crop" 
              alt="Healthy Beehive" 
              className="rounded-2xl shadow-inner object-cover w-full h-[400px]"
            />
          </div>
          {/* Accent Badge */}
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 border-t-4 border-amber-500">
            <p className="text-stone-800 font-bold text-lg">"The best way to prevent beetle slime."</p>
            <p className="text-amber-600 font-semibold text-sm">— Master Beekeeper</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
