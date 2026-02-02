import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Users, Calendar, Share2, CheckCircle2, Flag } from 'lucide-react';

export const CampaignDetails = () => {
    const { campaignId } = useParams();
    const navigate = useNavigate();
    const { campaigns, currentUser, joinCampaign } = useApp();
    const [showJoinSuccess, setShowJoinSuccess] = useState(false);

    const campaign = campaigns.find(c => c.id === campaignId);

    if (!campaign) {
        return <div className="p-20 text-center">Campaign not found</div>;
    }

    const isJoined = currentUser?.joinedCampaignIds?.includes(campaign.id);
    const percentComplete = Math.round((campaign.currentCount / campaign.goal) * 100);

    const handleJoin = () => {
        if (!currentUser) {
            navigate('/login');
            return;
        }
        if (!isJoined) {
            joinCampaign(campaign.id);
            setShowJoinSuccess(true);
            setTimeout(() => setShowJoinSuccess(false), 3000);
        }
    };

    return (
        <div className="animate-fade-in pb-20">
            {/* Hero Section */}
            <div className="relative h-[50vh] min-h-[400px]">
                <img src={campaign.coverImageUrl} alt={campaign.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 max-w-7xl mx-auto">
                    <button onClick={() => navigate('/campaigns')} className="text-white/80 hover:text-white flex items-center mb-6 transition-colors">
                        <ArrowLeft size={20} className="mr-2" /> Back to Campaigns
                    </button>
                    <span className="bg-bd-green text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                        {campaign.type} Campaign
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4 max-w-4xl leading-tight">
                        {campaign.title}
                    </h1>
                    <p className="text-xl text-slate-200 max-w-2xl leading-relaxed">
                        {campaign.subtitle}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 grid lg:grid-cols-3 gap-12">
                {/* Main Content: Storytelling */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 font-serif">The Story</h2>
                        <div 
                            className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600"
                            dangerouslySetInnerHTML={{ __html: campaign.story }}
                        ></div>
                        
                        <div className="mt-12 pt-12 border-t border-slate-100">
                             <h3 className="text-lg font-bold text-slate-900 mb-4">Organizer</h3>
                             <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                                    {campaign.organizer.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">{campaign.organizer}</p>
                                    <p className="text-sm text-slate-500">Verified Partner</p>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Participation */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sticky top-24">
                        <div className="mb-8 text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 text-bd-green rounded-full mb-4">
                                <Flag size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Join the Impact</h3>
                            <p className="text-sm text-slate-500 mt-2">Your participation makes the movement stronger.</p>
                        </div>

                        <div className="space-y-2 mb-8">
                            <div className="flex justify-between text-sm font-semibold">
                                <span className="text-bd-green">{campaign.currentCount.toLocaleString()} joined</span>
                                <span className="text-slate-400">of {campaign.goal.toLocaleString()}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                                <div 
                                    className="bg-bd-green h-3 rounded-full transition-all duration-1000 ease-out" 
                                    style={{ width: `${Math.min(100, percentComplete)}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-center text-slate-500 pt-1">{percentComplete}% of goal reached</p>
                        </div>

                        <div className="space-y-3">
                            {isJoined ? (
                                <div className="w-full py-4 bg-green-50 border border-green-200 text-green-700 rounded-xl font-bold flex items-center justify-center">
                                    <CheckCircle2 size={20} className="mr-2" /> You're participating!
                                </div>
                            ) : (
                                <button 
                                    onClick={handleJoin}
                                    className="w-full py-4 bg-bd-green text-white font-bold rounded-xl hover:bg-bd-teal shadow-md hover:shadow-lg transition-all transform active:scale-95"
                                >
                                    Join Campaign
                                </button>
                            )}
                            
                            <button className="w-full py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center">
                                <Share2 size={18} className="mr-2" /> Share with Friends
                            </button>
                        </div>

                        {showJoinSuccess && (
                             <div className="absolute top-0 left-0 right-0 -mt-16 mx-auto w-max bg-slate-800 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium animate-fade-in flex items-center">
                                <CheckCircle2 size={16} className="mr-2 text-green-400" />
                                Thanks for joining the campaign!
                             </div>
                        )}
                    </div>
                    
                    {/* Participant Avatars Preview */}
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                        <h4 className="text-sm font-bold text-slate-700 mb-4 flex items-center">
                            <Users size={16} className="mr-2" /> Community
                        </h4>
                        <div className="flex -space-x-3 overflow-hidden py-2">
                             {[...Array(6)].map((_, i) => (
                                <div key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white bg-slate-300 flex items-center justify-center text-xs font-bold text-white">
                                    {String.fromCharCode(65 + i)}
                                </div>
                             ))}
                             <div className="inline-block h-10 w-10 rounded-full ring-2 ring-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                                +3k
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};