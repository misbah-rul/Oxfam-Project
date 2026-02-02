import React from 'react';
import { Project } from '../types';
import { MapPin, Users, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onAction?: (project: Project) => void;
  actionLabel?: string;
  showProgress?: boolean;
  isSaved?: boolean;
  onToggleSave?: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
    project, 
    onAction, 
    actionLabel = "View Details", 
    showProgress = true,
    isSaved = false,
    onToggleSave 
}) => {
  const percentFunded = Math.min(100, Math.round((project.raised / project.fundingGoal) * 100));

  return (
    <div 
        className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md hover:border-bd-green/30 transition-all group flex flex-col h-full relative"
    >
      <div className="h-48 overflow-hidden relative cursor-pointer" onClick={() => onAction && onAction(project)}>
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm flex items-center">
            {project.sector}
        </div>
        {/* Verified Badge Overlay */}
        <div className="absolute bottom-3 left-3 bg-bd-green/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium text-white flex items-center shadow-sm">
            <ShieldCheck size={12} className="mr-1" /> Verified
        </div>
      </div>
      
      {/* Save Button */}
      {onToggleSave && (
          <button 
            onClick={(e) => {
                e.stopPropagation();
                onToggleSave(project.id);
            }}
            className={`absolute top-3 left-3 p-2 rounded-full shadow-sm backdrop-blur-sm transition-colors z-10 ${isSaved ? 'bg-white text-bd-red' : 'bg-black/20 text-white hover:bg-white hover:text-bd-red'}`}
          >
              <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
          </button>
      )}

      <div className="p-5 flex-1 flex flex-col cursor-pointer" onClick={() => onAction && onAction(project)}>
        <div className="mb-2">
            <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-bd-green transition-colors">{project.title}</h3>
            <div className="flex items-center text-slate-500 text-sm mt-1">
                <MapPin size={14} className="mr-1 text-slate-400" />
                {project.location}
            </div>
        </div>

        <p className="text-slate-600 text-sm mb-6 line-clamp-2 flex-1">{project.description}</p>

        {showProgress && (
            <div className="mb-4">
            <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-slate-500">Raised: <span className="text-slate-900">${project.raised.toLocaleString()}</span></span>
                <span className="text-bd-green">{percentFunded}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                    className="bg-bd-green h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${percentFunded}%` }}
                ></div>
            </div>
            </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
            <div className="flex items-center text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded">
                <Users size={14} className="mr-1.5 text-slate-400" />
                <span>{project.impactMetrics.beneficiaries.toLocaleString()} beneficiaries</span>
            </div>
            
            <span className="flex items-center text-sm font-semibold text-bd-green group-hover:translate-x-1 transition-transform">
                {actionLabel} <ArrowRight size={16} className="ml-1" />
            </span>
        </div>
      </div>
    </div>
  );
};