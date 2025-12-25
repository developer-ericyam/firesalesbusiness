
import React, { useState, useMemo, useEffect } from 'react';
import { PROJECTS } from '../constants';

const ITEMS_PER_PAGE = 6;

const Projects: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Ongoing'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // 1. Filter Logic: Handles the "100 data" scale by computing a subset
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesSearch = 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchQuery]);

  // Reset visible count when filters change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [statusFilter, searchQuery]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Discovery Layer */}
        <header className="mb-12">
          <div className="max-w-2xl mb-10">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">Project Portfolio</h1>
            <p className="text-xl text-slate-600">
              Explore our extensive track record of fire safety excellence across the region.
            </p>
          </div>

          {/* Sticky Toolbar Concept */}
          <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-md py-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input 
                type="text"
                placeholder="Search by client, location, or project..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
              />
            </div>

            <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl w-full md:w-auto overflow-x-auto">
              {(['All', 'Completed', 'Ongoing'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                    statusFilter === s ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-4 text-sm font-bold text-slate-400">
            Showing {displayedProjects.length} of {filteredProjects.length} matching projects
          </div>
        </header>

        {/* Project Grid */}
        {displayedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="group flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${(index % ITEMS_PER_PAGE) * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      project.status === 'Completed' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-6 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">{project.location}</p>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-xl font-black text-slate-900 mb-2 line-clamp-1">{project.title}</h3>
                  <p className="text-sm font-bold text-red-600 mb-4">{project.client}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.scope.slice(0, 2).map((item, i) => (
                      <span key={i} className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                        {item}
                      </span>
                    ))}
                    {project.scope.length > 2 && (
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                        +{project.scope.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No projects found</h3>
            <p className="text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
            <button 
              onClick={() => {setSearchQuery(''); setStatusFilter('All');}}
              className="mt-6 text-red-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="mt-16 text-center">
            <button 
              onClick={handleLoadMore}
              className="inline-flex items-center space-x-3 bg-slate-900 text-white px-10 py-4 rounded-full font-black hover:bg-red-600 transition-all transform hover:scale-105 shadow-xl"
            >
              <span>Load More Projects</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

        {/* Partners Section */}
        <section className="mt-32 pt-24 border-t border-slate-100">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Our Collaborative Partners</h2>
              <p className="text-slate-500">Working alongside the best architects and developers.</p>
           </div>
           <div className="flex flex-wrap justify-center gap-12 opacity-40">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="text-3xl font-black text-slate-900 tracking-tighter italic">PARTNER LOGO {i}</div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
