import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProjectCard } from '../components/ProjectCard';
import { Project } from '../types';
import { Search, Filter, AlertCircle, MapPin, DollarSign, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Discovery = () => {
  const { projects, currentUser, toggleSavedProject } = useApp();
  const navigate = useNavigate();
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [fundingStatus, setFundingStatus] = useState<'All' | 'High' | 'Low'>('All');
  const [showFilters, setShowFilters] = useState(false);

  const sectors = ['All', 'Education', 'Healthcare', 'Infrastructure', 'Technology', 'Agriculture'];
  
  // Extract unique locations from projects for filter
  const locations = ['All', ...Array.from(new Set(projects.map(p => p.location)))];

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSector === 'All' || p.sector === selectedSector;
    const matchesLocation = selectedLocation === 'All' || p.location === selectedLocation;
    
    let matchesFunding = true;
    const fundedPercent = (p.raised / p.fundingGoal) * 100;
    if (fundingStatus === 'High') matchesFunding = fundedPercent >= 50;
    if (fundingStatus === 'Low') matchesFunding = fundedPercent < 50;

    const isActive = p.status === 'active';
    return matchesSearch && matchesSector && matchesLocation && matchesFunding && isActive;
  });

  const handleViewDetails = (project: Project) => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Search & Filter Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-20 z-20">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Search initiatives by keyword..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-bd-green/50 focus:border-bd-green transition-shadow"
                />
            </div>
            <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center px-4 py-3 rounded-xl border transition-colors ${showFilters ? 'bg-slate-100 border-slate-300' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
            >
                <Filter size={20} className="mr-2 text-slate-500" />
                <span className="font-medium text-slate-700">Filters</span>
            </button>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 animate-fade-in">
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Sector</label>
                    <select 
                        value={selectedSector}
                        onChange={(e) => setSelectedSector(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bd-green/50 bg-slate-50"
                    >
                        {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Location</label>
                    <div className="relative">
                        <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <select 
                            value={selectedLocation}
                            onChange={(e) => setSelectedLocation(e.target.value)}
                            className="w-full pl-9 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bd-green/50 bg-slate-50"
                        >
                            {locations.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Funding Status</label>
                    <div className="relative">
                        <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <select 
                            value={fundingStatus}
                            onChange={(e) => setFundingStatus(e.target.value as any)}
                            className="w-full pl-9 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bd-green/50 bg-slate-50"
                        >
                            <option value="All">Any Status</option>
                            <option value="High">Mostly Funded (>50%)</option>
                            <option value="Low">Needs Support (&lt;50%)</option>
                        </select>
                    </div>
                </div>
            </div>
        )}
        
        {/* Active Filter Chips */}
        {(selectedSector !== 'All' || selectedLocation !== 'All' || fundingStatus !== 'All') && (
            <div className="flex flex-wrap gap-2 mt-4">
                {selectedSector !== 'All' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                        {selectedSector} <button onClick={() => setSelectedSector('All')} className="ml-2 hover:text-blue-900"><X size={12}/></button>
                    </span>
                )}
                {selectedLocation !== 'All' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700">
                        {selectedLocation} <button onClick={() => setSelectedLocation('All')} className="ml-2 hover:text-purple-900"><X size={12}/></button>
                    </span>
                )}
                 {fundingStatus !== 'All' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                        {fundingStatus === 'High' ? '> 50% Funded' : '< 50% Funded'} <button onClick={() => setFundingStatus('All')} className="ml-2 hover:text-green-900"><X size={12}/></button>
                    </span>
                )}
                <button onClick={() => {setSelectedSector('All'); setSelectedLocation('All'); setFundingStatus('All');}} className="text-xs text-slate-500 hover:text-bd-green underline">
                    Clear all
                </button>
            </div>
        )}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.length > 0 ? (
            filteredProjects.map(project => (
                <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onAction={handleViewDetails}
                    actionLabel="View Details"
                    isSaved={currentUser?.savedProjectIds?.includes(project.id)}
                    onToggleSave={toggleSavedProject}
                />
            ))
        ) : (
            <div className="col-span-full py-20 text-center bg-white rounded-xl border border-dashed border-slate-200">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle size={32} />
                </div>
                <h3 className="text-lg font-medium text-slate-900">No projects found</h3>
                <p className="text-slate-500 mt-1">Try adjusting your filters to see more results.</p>
                <button 
                    onClick={() => {setSearchTerm(''); setSelectedSector('All'); setSelectedLocation('All'); setFundingStatus('All');}} 
                    className="mt-6 text-bd-green font-medium hover:underline"
                >
                    Reset all filters
                </button>
            </div>
        )}
      </div>
    </div>
  );
};