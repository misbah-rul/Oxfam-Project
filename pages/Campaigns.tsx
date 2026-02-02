import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Users, Calendar, Flag } from 'lucide-react';

export const Campaigns = () => {
    const { campaigns } = useApp();
    const navigate = useNavigate();

    // Only show published campaigns to the public
    const visibleCampaigns = campaigns.filter(c => c.status === 'published');

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="text-center max-w-2xl mx-auto pt-8">
                <span className="text-bd-green font-bold tracking-wider uppercase text-sm">Impact Drives</span>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">Join a Movement</h1>
                <p className="text-slate-600">
                    Participate in thematic campaigns driven by the community. These are long-term, coordinated efforts to solve systemic issues.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {visibleCampaigns.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                        <p className="text-slate-500">No active campaigns at the moment. Check back soon!</p>
                    </div>
                ) : (
                    visibleCampaigns.map(campaign => (
                        <div key={campaign.id} className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all flex flex-col h-full">
                            <div className="h-56 relative overflow-hidden">
                                <img 
                                    src={campaign.coverImageUrl} 
                                    alt={campaign.title} 
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                                />
                                <div className="absolute top-4 left-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-white ${
                                        campaign.type === 'relief' ? 'bg-red-500' : 'bg-indigo-500'
                                    }`}>
                                        {campaign.type}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="mb-4">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-bd-green transition-colors">{campaign.title}</h2>
                                    <p className="text-slate-600 line-clamp-3 leading-relaxed">{campaign.subtitle}</p>
                                </div>

                                <div className="mt-auto space-y-6">
                                    {/* Progress */}
                                    <div>
                                        <div className="flex justify-between text-sm font-semibold mb-2">
                                            <span className="text-slate-700">{campaign.currentCount.toLocaleString()} Participants</span>
                                            <span className="text-slate-400">Goal: {campaign.goal.toLocaleString()}</span>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                            <div 
                                                className="bg-bd-green h-2 rounded-full" 
                                                style={{ width: `${Math.min(100, (campaign.currentCount / campaign.goal) * 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                        <div className="text-xs text-slate-500 flex items-center">
                                            <Calendar size={14} className="mr-1.5" />
                                            Ends {new Date(campaign.endDate).toLocaleDateString()}
                                        </div>
                                        <button 
                                            onClick={() => navigate(`/campaigns/${campaign.id}`)}
                                            className="text-bd-green font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform"
                                        >
                                            Read Story <ArrowRight size={16} className="ml-1" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};