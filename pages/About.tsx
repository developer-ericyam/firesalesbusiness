
import React from 'react';
import { TEAM } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
              A Legacy of <br/><span className="text-red-600">Reliability</span>.
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Founded in 1998, IgnisGuard started as a small maintenance shop in Shah Alam. Today, we are one of Malaysia's leading fire protection firms, trusted by Fortune 500 companies and government agencies alike.
            </p>
            <div className="grid grid-cols-2 gap-8 py-8 border-y border-slate-100">
              <div>
                <span className="block text-4xl font-black text-red-600 mb-2">25+</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Years Experience</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-red-600 mb-2">1,200+</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Projects Done</span>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600 rounded-3xl -z-10 animate-pulse"></div>
             <img src="https://picsum.photos/seed/aboutmain/800/800" className="rounded-3xl shadow-2xl relative z-10" alt="Brand Legacy" />
          </div>
        </div>
      </section>

      {/* Team Section - Refactored to Grid */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Our Dedicated Experts</h2>
            <div className="w-20 h-1.5 bg-red-600 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              Our team consists of certified fire engineers, safety auditors, and strategic planners committed to your protection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {TEAM.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Mission */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-600 to-transparent"></div>
             <h2 className="text-4xl md:text-6xl font-black mb-10 relative z-10">Protecting Lives <br/>is our DNA.</h2>
             <div className="max-w-3xl mx-auto space-y-8 relative z-10 text-slate-400 text-lg">
                <p>To provide high-quality fire safety products that conform to global standards while delivering exceptional technical consultancy.</p>
                <div className="h-px bg-white/10"></div>
                <p className="italic text-red-500 font-bold">"Zero fire incidents is our ultimate metric for success."</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const TeamCard: React.FC<{ member: any }> = ({ member }) => (
  <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 group">
    <div className="relative h-80 overflow-hidden">
      <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
         <p className="text-white text-sm italic">{member.bio}</p>
      </div>
    </div>
    <div className="p-8 text-center">
      <h3 className="text-2xl font-black text-slate-900 mb-1">{member.name}</h3>
      <div className="inline-block bg-red-50 px-3 py-1 rounded-full mb-4">
        <p className="text-red-600 font-bold text-[10px] uppercase tracking-widest">{member.role}</p>
      </div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{member.department} Division</p>
    </div>
  </div>
);

export default About;
