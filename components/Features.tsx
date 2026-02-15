
import React from 'react';
import { ShieldIcon, BeeIcon, CheckIcon } from './Icons';

const Features: React.FC = () => {
  const steps = [
    {
      title: "Place",
      desc: "Lay the special BeehiveGuard material at the entrance and internal crevices of your hive.",
      icon: <div className="bg-stone-100 p-3 rounded-full text-stone-800"><ShieldIcon /></div>
    },
    {
      title: "Capture",
      desc: "Hive beetles are naturally drawn to the material and become inextricably trapped in the fibers.",
      icon: <div className="bg-amber-100 p-3 rounded-full text-amber-600"><BeeIcon /></div>
    },
    {
      title: "Dispose",
      desc: "Once the material has captured the beetles, simply remove, destroy, and replace it.",
      icon: <div className="bg-green-100 p-3 rounded-full text-green-600"><CheckIcon /></div>
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-stone-900 mb-4">How BeehiveGuard Works</h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            Our specialized entrapment material uses no poisons or chemicals. It leverages the beetles' own behavior against them.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="group p-8 rounded-2xl bg-stone-50 hover:bg-white border border-transparent hover:border-amber-200 transition-all hover:shadow-xl relative overflow-hidden">
              <div className="mb-6 relative z-10">{step.icon}</div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4 relative z-10">{step.title}</h3>
              <p className="text-stone-600 leading-relaxed relative z-10">{step.desc}</p>
              <div className="absolute top-0 right-0 text-stone-100 font-bold text-8xl -mr-4 -mt-4 z-0 group-hover:text-amber-50 transition-colors">
                {idx + 1}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 md:p-12 bg-stone-900 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="mb-8 md:mb-0 md:mr-8">
            <h3 className="text-3xl font-display font-bold mb-4">Ready to stop hive beetles?</h3>
            <p className="text-stone-400 text-lg max-w-md">Join hundreds of beekeepers who have switched to a safer, more effective solution.</p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <li className="flex items-center space-x-2">
              <CheckIcon className="text-amber-400 w-5 h-5" />
              <span>Chemical Free</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckIcon className="text-amber-400 w-5 h-5" />
              <span>Hive Safe</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckIcon className="text-amber-400 w-5 h-5" />
              <span>20-Piece Pack</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckIcon className="text-amber-400 w-5 h-5" />
              <span>Easy Disposal</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Features;
