import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Project, Intent } from '../types';
import { 
  MapPin, 
  Target, 
  Users, 
  ShieldCheck, 
  ArrowLeft, 
  Building, 
  Share2, 
  Info,
  X,
  GraduationCap,
  Handshake,
  Coins,
  CheckCircle2
} from 'lucide-react';

// Intent Options Mapping
const INTENT_OPTIONS = [
    { 
        id: 'mentorship', 
        label: 'Mentor', 
        icon: GraduationCap, 
        desc: 'Share expertise & guidance', 
        color: 'text-indigo-600 bg-indigo-50 border-indigo-200' 
    },
    { 
        id: 'partnership', 
        label: 'Collaborate', 
        icon: Handshake, 
        desc: 'Strategic partnership', 
        color: 'text-blue-600 bg-blue-50 border-blue-200' 
    },
    { 
        id: 'funding', 
        label: 'Support', 
        icon: Coins, 
        desc: 'Financial or resource aid', 
        color: 'text-emerald-600 bg-emerald-50 border-emerald-200' 
    }
] as const;

const IntentModal = ({ project, onClose, onConfirm }: { project: Project; onClose: () => void; onConfirm: (data: any) => void }) => {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [type, setType] = useState<Intent['type']>('mentorship');
    const [message, setMessage] = useState('');

    const handleSubmit = () => {
        onConfirm({ type, message, toProjectId: project.id });
        setStep('success');
    };

    if (step === 'success') {
        return (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden text-center p-8">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Request Sent!</h3>
                    <p className="text-slate-500 text-sm mb-8">
                        The project owner has been notified of your interest. You can track the status in your Dashboard.
                    </p>
                    <button 
                        onClick={onClose}
                        className="w-full py-3 bg-bd-green text-white font-bold rounded-xl hover:bg-bd-teal transition-colors"
                    >
                        Done
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Express Interest</h3>
                        <p className="text-xs text-slate-500">Connect with {project.title}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors"><X size={20} className="text-slate-500" /></button>
                </div>
                
                <div className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">How would you like to contribute?</label>
                        <div className="grid grid-cols-1 gap-3">
                            {INTENT_OPTIONS.map((opt) => (
                                <button
                                    key={opt.id}
                                    onClick={() => setType(opt.id as Intent['type'])}
                                    className={`p-4 rounded-xl border-2 text-left transition-all flex items-center ${
                                        type === opt.id 
                                        ? `border-bd-green bg-green-50 ring-1 ring-bd-green` 
                                        : 'border-slate-100 hover:border-slate-200 bg-white'
                                    }`}
                                >
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${opt.color}`}>
                                        <opt.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{opt.label}</h4>
                                        <p className="text-xs text-slate-500">{opt.desc}</p>
                                    </div>
                                    {type === opt.id && <div className="ml-auto text-bd-green"><CheckCircle2 size={20} /></div>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Message <span className="text-slate-400 font-normal">(Optional)</span></label>
                        <textarea 
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={3}
                            className="w-full border-slate-300 rounded-xl shadow-sm focus:border-bd-green focus:ring-bd-green p-3 border text-sm"
                            placeholder="Introduce yourself and describe how you'd like to help..."
                        ></textarea>
                        <div className="mt-2 flex items-start space-x-2 text-xs text-slate-500 bg-slate-50 p-2 rounded">
                            <Info size={14} className="mt-0.5 flex-shrink-0" />
                            <p>Your verified profile will be shared with the organization.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end space-x-3">
                    <button onClick={onClose} className="px-5 py-2.5 text-slate-700 font-bold hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
                    <button 
                        onClick={handleSubmit}
                        className="px-5 py-2.5 bg-bd-green text-white font-bold rounded-xl hover:bg-bd-teal shadow-md hover:shadow-lg transition-all"
                    >
                        Send Request
                    </button>
                </div>
            </div>
        </div>
    );
};

export const ProjectDetails = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const { projects, currentUser, addIntent, allUsers } = useApp();
    const [showModal, setShowModal] = useState(false);

    const project = projects.find(p => p.id === projectId);
    const owner = allUsers.find(u => u.id === project?.ownerId);

    // Profile Completion Check (Proxy for Onboarding)
    const isProfileComplete = currentUser && currentUser.interests && currentUser.interests.length > 0;

    if (!project) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-900">Project Not Found</h2>
                <button onClick={() => navigate('/discover')} className="mt-4 text-bd-green hover:underline">Back to Discovery</button>
            </div>
        );
    }

    const handleConfirmIntent = (data: any) => {
        addIntent({ ...data, fromUserId: currentUser?.id });
    };

    const percentFunded = Math.min(100, Math.round((project.raised / project.fundingGoal) * 100));

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
            {/* Breadcrumb / Back */}
            <button onClick={() => navigate('/discover')} className="flex items-center text-slate-500 hover:text-bd-green transition-colors font-medium">
                <ArrowLeft size={18} className="mr-2" /> Back to Initiatives
            </button>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column: Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Header Image */}
                    <div className="rounded-2xl overflow-hidden shadow-sm h-80 relative">
                        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-sm font-bold text-slate-800 shadow-sm">
                            {project.sector}
                        </div>
                    </div>

                    {/* Main Info */}
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-4">{project.title}</h1>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-6">
                            <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full">
                                <MapPin size={16} className="mr-2 text-slate-400" /> {project.location}
                            </div>
                            <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full">
                                <Building size={16} className="mr-2 text-slate-400" /> {owner?.organization || 'Local Organization'}
                            </div>
                            <div className="flex items-center bg-green-50 text-bd-green px-3 py-1.5 rounded-full font-medium border border-green-100">
                                <ShieldCheck size={16} className="mr-2" /> Verified Initiative
                            </div>
                        </div>
                        
                        <div className="prose prose-slate max-w-none">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">About the Initiative</h3>
                            <p className="text-slate-600 leading-relaxed">{project.description}</p>
                            <p className="text-slate-600 leading-relaxed mt-4">
                                This project aims to address critical gaps in the {project.sector.toLowerCase()} sector in {project.location}. 
                                By partnering with local stakeholders, we ensure sustainable and community-led development.
                            </p>
                        </div>
                    </div>

                    {/* Impact Metrics */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                            <Target size={20} className="mr-2 text-bd-green" /> Impact Goals
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-4 rounded-xl">
                                <p className="text-sm text-slate-500 mb-1">Direct Beneficiaries</p>
                                <p className="text-2xl font-bold text-slate-900">{project.impactMetrics.beneficiaries.toLocaleString()}</p>
                                <p className="text-xs text-slate-400 mt-2">Validated by local census</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl">
                                <p className="text-sm text-slate-500 mb-1">Outcome</p>
                                <p className="text-lg font-semibold text-slate-900">{project.impactMetrics.description}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Sidebar Actions */}
                <div className="space-y-6">
                    {/* Action Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-24">
                        <div className="mb-6">
                            <div className="flex justify-between items-end mb-2">
                                <p className="text-sm text-slate-500">Raised so far</p>
                                <p className="font-bold text-2xl text-slate-900">${project.raised.toLocaleString()}</p>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden mb-2">
                                <div className="bg-bd-green h-full rounded-full" style={{ width: `${percentFunded}%` }}></div>
                            </div>
                            <div className="flex justify-between text-xs text-slate-500">
                                <span>{percentFunded}% funded</span>
                                <span>Goal: ${project.fundingGoal.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button 
                                onClick={() => setShowModal(true)}
                                disabled={!isProfileComplete}
                                className={`w-full py-4 rounded-xl font-bold text-lg shadow-md transition-all flex items-center justify-center ${
                                    isProfileComplete 
                                    ? 'bg-bd-green text-white hover:bg-bd-teal hover:shadow-lg' 
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                }`}
                            >
                                {isProfileComplete ? 'Connect & Support' : 'Log in to Connect'}
                            </button>
                            
                            {!currentUser ? (
                                <p className="text-xs text-center text-slate-500 bg-slate-50 p-2 rounded-lg">
                                    You must <Link to="/login" className="text-bd-green underline">log in</Link> to engage.
                                </p>
                            ) : !isProfileComplete ? (
                                <p className="text-xs text-center text-slate-500 bg-slate-50 p-2 rounded-lg">
                                    Complete your <Link to="/onboarding" className="text-bd-green underline">profile onboarding</Link> to connect.
                                </p>
                            ) : null}

                            <button className="w-full py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center">
                                <Share2 size={18} className="mr-2" /> Share Initiative
                            </button>
                        </div>
                    </div>

                    {/* Owner Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Organized by</h4>
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                                <img src={owner?.avatarUrl} alt={owner?.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">{owner?.name}</p>
                                <p className="text-xs text-slate-500">{owner?.organization}</p>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center text-xs text-green-600 bg-green-50 p-2 rounded">
                            <ShieldCheck size={14} className="mr-1.5" /> Identity & Registration Verified
                        </div>
                    </div>
                </div>
            </div>

            {showModal && project && <IntentModal project={project} onClose={() => setShowModal(false)} onConfirm={handleConfirmIntent} />}
        </div>
    );
};