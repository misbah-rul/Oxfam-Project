import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, ShieldCheck, Users, Search, HandHeart, LineChart } from 'lucide-react';

export const Landing = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-12 lg:pt-32 lg:pb-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
            Bridge the Gap.<br />
            <span className="text-bd-green">Build Bangladesh.</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            The trusted digital platform connecting the global Bangladeshi diaspora with verified, impactful development initiatives on the ground.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/discover" className="px-8 py-4 bg-bd-green text-white font-bold rounded-xl hover:bg-bd-teal transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center">
                    Explore Initiatives <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/onboarding" className="px-8 py-4 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow-md flex items-center justify-center">
                    Join Platform
                </Link>
            </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-slate-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
                  <p className="text-slate-500 mt-4 max-w-xl mx-auto">A transparent, structured process to ensure your contribution creates real value.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-12 relative">
                  {/* Connector Line (Desktop) */}
                  <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-10 transform scale-x-75"></div>

                  <div className="relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-4 ring-white">
                          <Search size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">1. Discover</h3>
                      <p className="text-slate-600 leading-relaxed">
                          Browse verified projects across sectors like Education, Healthcare, and Infrastructure. Filter by location and impact goals.
                      </p>
                  </div>

                  <div className="relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                      <div className="w-16 h-16 bg-bd-green/20 text-bd-green rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-4 ring-white">
                          <HandHeart size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">2. Connect</h3>
                      <p className="text-slate-600 leading-relaxed">
                          Engage directly with project owners. Offer funding, mentorship, or strategic partnership through intent-based requests.
                      </p>
                  </div>

                  <div className="relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                      <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-4 ring-white">
                          <LineChart size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">3. Track Impact</h3>
                      <p className="text-slate-600 leading-relaxed">
                          Receive regular updates and impact metrics. Watch how your contribution transforms lives in real-time.
                      </p>
                  </div>
              </div>
          </div>
      </section>

      {/* Trust & Verification */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-bd-slate rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
                <div className="p-12 md:p-16 flex flex-col justify-center">
                    <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-3 py-1 rounded-full w-fit mb-6 backdrop-blur-sm border border-white/20">
                        <ShieldCheck size={16} className="text-bd-green" />
                        <span className="text-sm font-medium">Platform Guarantee</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Verified Trust. <br/>Measurable Impact.</h2>
                    <p className="text-slate-300 text-lg leading-relaxed mb-8">
                        We don't just list projects; we verify partners. Every local organization submits legal registration and undergoes a background check before they can list an initiative.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center text-white">
                            <div className="w-6 h-6 rounded-full bg-bd-green flex items-center justify-center mr-3 text-xs">✓</div>
                            <span>NGO Bureau Verification</span>
                        </li>
                        <li className="flex items-center text-white">
                            <div className="w-6 h-6 rounded-full bg-bd-green flex items-center justify-center mr-3 text-xs">✓</div>
                            <span>Identity Checks for Diaspora</span>
                        </li>
                        <li className="flex items-center text-white">
                            <div className="w-6 h-6 rounded-full bg-bd-green flex items-center justify-center mr-3 text-xs">✓</div>
                            <span>Transparent Fund Flow</span>
                        </li>
                    </ul>
                </div>
                <div className="relative bg-slate-800 h-64 md:h-auto">
                    <img 
                        src="https://images.unsplash.com/photo-1596541530931-1e2473859714?q=80&w=2070&auto=format&fit=crop" 
                        alt="Bangladesh rural landscape" 
                        className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-bd-slate to-transparent"></div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};