import React from "react";
import { Link } from "react-router-dom";
import { CERT_LOGOS, PRODUCTS, PROJECTS, PARTNERS } from "../constants";

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Premium Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-slate-900">
        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/background.webp"
            alt="Premium Architectural Safety"
            className="w-full h-full object-cover animate-ken-burns opacity-60"
          />

          {/* Multi-layered Overlays */}
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/80 to-red-900/20"></div>

          {/* High-Tech Grid & Scan Line Effect */}
          <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent animate-scan-line"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Main Text Content */}
            <div className="lg:col-span-7">
              <div className="animate-in slide-in-from-left-12 duration-1000 delay-200">
                <div className="flex items-center space-x-3 mb-8">
                  <span className="h-px w-12 bg-red-600"></span>
                  <span className="text-red-500 text-[10px] font-black tracking-[0.4em] uppercase">
                    Securing the Future Since 1998
                  </span>
                </div>

                <h1 className="text-3xl md:text-[4rem] font-black text-white mb-8 leading-[1] tracking-tighter">
                  Total <span className="text-red-600 italic">Protection</span>
                  <br />
                  Without{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400">
                    Compromise.
                  </span>
                </h1>

                <p className="md:text-2xl text-slate-400 mb-12 max-w-xl leading-relaxed font-light">
                  IgnisGuard engineers bespoke fire safety ecosystems for
                  mission-critical infrastructure and high-rise developments
                  across Southeast Asia.
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                  <Link
                    to="/products"
                    className="group relative bg-red-600 text-white text-center px-12 py-6 rounded-full font-black text-lg hover:bg-red-700 transition-all shadow-2xl shadow-red-900/40 overflow-hidden"
                  >
                    <span className="relative z-10">Discover Solutions</span>
                    <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                  </Link>
                  <Link
                    to="/contact"
                    className="px-12 py-6 rounded-full font-black text-lg text-white border-2 border-white/20 hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md"
                  >
                    Site Risk Audit
                  </Link>
                </div>
              </div>
            </div>

            {/* Floating Glassmorphic Component */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="animate-in slide-in-from-right-12 duration-1000 delay-700">
                <div className="relative">
                  {/* Decorative Glow */}
                  <div className="absolute -inset-4 bg-red-600/20 blur-3xl rounded-full"></div>

                  <div className="relative bg-slate-900/40 backdrop-blur-3xl border border-white/10 p-10 rounded-[3rem] shadow-2xl">
                    <div className="flex items-center justify-between mb-10">
                      <div className="flex items-center space-x-4">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-white text-xs font-black tracking-widest uppercase opacity-60">
                          System Ready
                        </span>
                      </div>
                      <span className="text-red-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-red-500/10 rounded-full border border-red-500/20">
                        Active Monitoring
                      </span>
                    </div>

                    <div className="space-y-8">
                      <div className="flex items-start space-x-6">
                        <div className="bg-red-600/20 p-3 rounded-2xl border border-red-600/30">
                          <svg
                            className="w-6 h-6 text-red-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white font-black text-lg">
                            Zero-Failure Engineering
                          </p>
                          <p className="text-slate-400 text-sm">
                            Industrial grade hardware with redundant
                            communication protocols.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-6">
                        <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                          <svg
                            className="w-6 h-6 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white font-black text-lg">
                            NFPA 2024 Compliant
                          </p>
                          <p className="text-slate-400 text-sm">
                            Always ahead of international and local safety
                            standards.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                      <div className="text-center">
                        <p className="text-white font-black text-2xl">25k+</p>
                        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">
                          Sensors Managed
                        </p>
                      </div>
                      <div className="h-8 w-px bg-white/10"></div>
                      <div className="text-center">
                        <p className="text-white font-black text-2xl">100%</p>
                        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">
                          Audit Success
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Scroll Call-to-action */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-red-600 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-b relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-10">
            Global Certification & Compliance
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 transition-all duration-700">
            {CERT_LOGOS.map((cert) => (
              <img
                key={cert.name}
                src={cert.url}
                alt={cert.name}
                title={cert.name}
                className="h-[200px] w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 text-center">
            {[
              { value: "25+", label: "Years Experience" },
              { value: "1.2k+", label: "Deployments" },
              { value: "500+", label: "Enterprise Clients" },
              { value: "0", label: "Incidents" },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-6xl font-black text-red-600 mb-4 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Clients Marquee */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            The Standard of Choice
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto rounded-full"></div>
        </div>
        <div className="relative flex overflow-x-hidden group">
          <div className="py-12 animate-marquee flex whitespace-nowrap items-center">
            {PARTNERS.map((partner, i) => (
              <div key={i} className="mx-20 flex flex-col items-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-10 w-auto transition-all duration-500"
                />
                <span className="mt-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
          <div className="absolute top-0 py-12 animate-marquee2 flex whitespace-nowrap items-center">
            {PARTNERS.map((partner, i) => (
              <div key={i} className="mx-20 flex flex-col items-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-10 w-auto transition-all duration-500"
                />
                <span className="mt-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Why Us */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1]">
                Engineered for
                <br />
                Absolute Safety.
              </h2>
              <p className="text-xl text-slate-500 leading-relaxed">
                We provide a unified safety architecture, combining active
                suppression with intelligent monitoring to protect your most
                valuable assets.
              </p>
            </div>
            <Link
              to="/about"
              className="text-red-600 font-black flex items-center space-x-3 group text-lg"
            >
              <span>Explore Corporate DNA</span>
              <svg
                className="w-6 h-6 transform group-hover:translate-x-3 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Predictive Monitoring",
                desc: "IoT-enabled sensors that identify potential hazards before they escalate.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
              {
                title: "Global Compliance",
                desc: "Strict adherence to UL, FM Global, and Malaysian BOMBA regulations.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Expert Maintenance",
                desc: "On-demand certified engineers available 24/7 for system integrity.",
                icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-700 group"
              >
                <div className="w-20 h-20 bg-red-50 rounded-[2rem] flex items-center justify-center text-red-600 mb-10 group-hover:bg-red-600 group-hover:text-white transition-all duration-700 transform group-hover:rotate-6">
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={feature.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-6">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-lg leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-red-600 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-700 skew-x-12 transform translate-x-32 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-8xl font-black text-white mb-10 leading-[0.9] tracking-tighter">
            Don't Wait For
            <br />
            The Incident.
          </h2>
          <p className="text-2xl text-red-100 opacity-90 leading-relaxed mb-16 max-w-3xl mx-auto">
            Secure your asset's future today. Our senior engineering directors
            are ready for a confidential site assessment.
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center space-x-6 bg-white text-red-600 px-16 py-8 rounded-full font-black text-2xl hover:bg-slate-900 hover:text-white transition-all transform hover:scale-105 shadow-2xl"
          >
            <span>Book Safety Audit</span>
            <svg
              className="w-8 h-8 transform group-hover:translate-x-3 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
        @keyframes ken-burns {
          0% { transform: scale(1.1); }
          100% { transform: scale(1.3); }
        }
        @keyframes scan-line {
          0% { top: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-marquee { animation: marquee 50s linear infinite; }
        .animate-marquee2 { animation: marquee2 50s linear infinite; }
        .animate-ken-burns { animation: ken-burns 30s ease-in-out infinite alternate; }
        .animate-scan-line { animation: scan-line 6s linear infinite; }
      `}</style>
    </div>
  );
};

export default Home;
