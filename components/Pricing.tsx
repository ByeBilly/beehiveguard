
import React, { useState } from 'react';
import { CheckIcon } from './Icons';

const Pricing: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFakePaypal = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate a payment process
    setIsSuccess(true);
    setTimeout(() => {
      setShowCheckout(false);
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <section id="pricing" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-display font-bold text-stone-900 mb-6">Simple, Honest Pricing.</h2>
            <p className="text-lg text-stone-600 mb-8">
              Protect multiple hives with our standard bundle. Each pack contains 20 precision-cut pieces of our proprietary entrapment material.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-start">
                <div className="mt-1 bg-amber-500 rounded-full p-0.5">
                  <CheckIcon className="w-4 h-4 text-white" />
                </div>
                <p className="ml-3 text-stone-700 font-medium">Free shipping on orders over 3 packs</p>
              </div>
              <div className="flex items-start">
                <div className="mt-1 bg-amber-500 rounded-full p-0.5">
                  <CheckIcon className="w-4 h-4 text-white" />
                </div>
                <p className="ml-3 text-stone-700 font-medium">Biodegradable component option coming soon</p>
              </div>
              <div className="flex items-start">
                <div className="mt-1 bg-amber-500 rounded-full p-0.5">
                  <CheckIcon className="w-4 h-4 text-white" />
                </div>
                <p className="ml-3 text-stone-700 font-medium">Trusted by commercial and hobbyist keepers</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-md">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-stone-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 text-xs font-bold uppercase rounded-bl-xl">50% OFF SALE</div>
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-stone-900 mb-2">The Guard Pack</h3>
                <p className="text-stone-500">20 Pieces of Protection</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-stone-900">$39.90</span>
                  <span className="text-stone-400 ml-2 line-through">$79.80</span>
                </div>
                <p className="text-amber-600 font-bold text-sm mt-1 uppercase tracking-wider">Limited Time Special Offer</p>
              </div>
              
              <div className="bg-amber-50 rounded-2xl p-4 mb-8">
                <p className="text-amber-800 font-semibold text-sm">Included in every order:</p>
                <ul className="mt-3 space-y-2 text-stone-700 text-sm">
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2"></span>
                    20 Entrapment pieces (Just $1.99/ea)
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2"></span>
                    Installation guide
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2"></span>
                    Beetle monitoring log (Digital)
                  </li>
                </ul>
              </div>

              {!showCheckout ? (
                <button 
                  onClick={() => setShowCheckout(true)}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl"
                >
                  Purchase Now
                </button>
              ) : (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {isSuccess ? (
                    <div className="text-center py-6 bg-green-50 rounded-xl border border-green-200">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckIcon className="text-white w-8 h-8" />
                      </div>
                      <h4 className="text-green-800 font-bold text-lg">Payment Successful!</h4>
                      <p className="text-green-700 text-sm">Thank you for protecting your bees.</p>
                    </div>
                  ) : (
                    <>
                      <div className="p-4 bg-blue-50 rounded-xl flex items-center justify-between border border-blue-100">
                        <span className="text-blue-800 font-bold italic tracking-tighter text-xl">PayPal</span>
                        <span className="text-blue-600 text-xs font-semibold">Fast & Secure</span>
                      </div>
                      <form onSubmit={handleFakePaypal} className="space-y-4">
                        <input required type="text" placeholder="Cardholder Name" className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none" />
                        <div className="flex space-x-2">
                          <input required type="text" placeholder="MM/YY" className="w-1/2 p-3 bg-stone-50 border border-stone-200 rounded-lg text-sm" />
                          <input required type="text" placeholder="CVV" className="w-1/2 p-3 bg-stone-50 border border-stone-200 rounded-lg text-sm" />
                        </div>
                        <button className="w-full py-4 bg-[#0070ba] hover:bg-[#003087] text-white rounded-xl font-bold text-lg transition-all">
                          Pay Now with PayPal
                        </button>
                        <button type="button" onClick={() => setShowCheckout(false)} className="w-full text-stone-500 text-sm font-medium">Cancel</button>
                      </form>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
