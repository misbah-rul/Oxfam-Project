import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    CheckCircle2, 
    Upload, 
    Globe, 
    Building, 
    User, 
    MapPin, 
    Briefcase,
    ArrowRight,
    ArrowLeft,
    Heart,
    Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

type Step = 'role' | 'profile' | 'interests' | 'intent' | 'complete';

export const Onboarding = () => {
    const { updateUserProfile, loginAs } = useApp();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState<Step>('role');
    const [role, setRole] = useState<'diaspora' | 'local'>('diaspora');
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        organization: '',
        avatarUrl: '',
        interests: [] as string[],
        skills: [] as string[],
        intents: [] as string[]
    });

    const handleNext = () => {
        if (currentStep === 'role') setCurrentStep('profile');
        else if (currentStep === 'profile') setCurrentStep('interests');
        else if (currentStep === 'interests') setCurrentStep('intent');
        else if (currentStep === 'intent') {
            // Submit
            loginAs(role); // Ensure role is set
            updateUserProfile({
                name: formData.name || 'New Member',
                location: formData.location,
                organization: formData.organization,
                avatarUrl: formData.avatarUrl || 'https://picsum.photos/200/200?random=99',
                interests: formData.interests,
                skills: formData.skills,
                role: role,
                status: 'pending', // Default to pending
                verified: false // Not verified until Admin approves
            });
            setCurrentStep('complete');
        }
    };

    const handleBack = () => {
        if (currentStep === 'profile') setCurrentStep('role');
        else if (currentStep === 'interests') setCurrentStep('profile');
        else if (currentStep === 'intent') setCurrentStep('interests');
    };

    const toggleSelection = (list: string[], item: string, field: 'interests' | 'skills' | 'intents') => {
        const newList = list.includes(item) 
            ? list.filter(i => i !== item) 
            : [...list, item];
        setFormData({ ...formData, [field]: newList });
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, avatarUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    // --- Render Steps ---

    const renderStepIndicator = () => {
        const steps = ['role', 'profile', 'interests', 'intent'];
        const activeIdx = steps.indexOf(currentStep);
        if (currentStep === 'complete') return null;

        return (
            <div className="flex justify-center mb-8">
                <div className="flex items-center space-x-4">
                    {steps.map((s, idx) => (
                        <div key={s} className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                                idx <= activeIdx ? 'bg-bd-green text-white' : 'bg-slate-200 text-slate-500'
                            }`}>
                                {idx + 1}
                            </div>
                            {idx < steps.length - 1 && (
                                <div className={`w-8 h-0.5 mx-2 ${idx < activeIdx ? 'bg-bd-green' : 'bg-slate-200'}`}></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderRoleStep = () => (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-900 text-center">Choose your role</h2>
            <div className="grid md:grid-cols-2 gap-4">
                <button 
                    onClick={() => setRole('diaspora')}
                    className={`p-6 border-2 rounded-xl text-left transition-all ${role === 'diaspora' ? 'border-bd-green bg-green-50 ring-1 ring-bd-green' : 'border-slate-100 hover:border-slate-300 bg-white'}`}
                >
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                        <Globe size={24} />
                    </div>
                    <h3 className="font-bold text-slate-900">Diaspora Member</h3>
                    <p className="text-sm text-slate-500 mt-2">I want to discover, fund, and mentor projects in Bangladesh.</p>
                </button>

                    <button 
                    onClick={() => setRole('local')}
                    className={`p-6 border-2 rounded-xl text-left transition-all ${role === 'local' ? 'border-bd-green bg-green-50 ring-1 ring-bd-green' : 'border-slate-100 hover:border-slate-300 bg-white'}`}
                >
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4">
                        <Building size={24} />
                    </div>
                    <h3 className="font-bold text-slate-900">Local Organization</h3>
                    <p className="text-sm text-slate-500 mt-2">I represent an NGO or development project seeking support.</p>
                </button>
            </div>
        </div>
    );

    const renderProfileStep = () => (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-900 text-center">Tell us about yourself</h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                            placeholder="e.g. Dr. Sarah Rahman"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Current Location</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            value={formData.location}
                            onChange={(e) => setFormData({...formData, location: e.target.value})}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                            placeholder="e.g. London, UK"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Profession / Organization</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            value={formData.organization}
                            onChange={(e) => setFormData({...formData, organization: e.target.value})}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                            placeholder="e.g. Senior Consultant at NHS"
                        />
                    </div>
                </div>

                <div className="pt-4">
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        accept="image/*" 
                        className="hidden" 
                    />
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer relative overflow-hidden group"
                    >
                        {formData.avatarUrl ? (
                            <div className="relative">
                                <img src={formData.avatarUrl} alt="Preview" className="w-24 h-24 rounded-full object-cover mb-2 ring-4 ring-slate-100" />
                                <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Upload className="text-white" size={20} />
                                </div>
                            </div>
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-slate-100 transition-colors">
                                <Upload className="text-slate-400" size={32} />
                            </div>
                        )}
                        <h4 className="font-medium text-slate-900 text-sm mt-2">
                            {formData.avatarUrl ? 'Change Photo' : 'Upload Profile Photo'}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">JPG, PNG up to 5MB</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderInterestsStep = () => {
        const interestOptions = ['Education', 'Healthcare', 'Infrastructure', 'Technology', 'Agriculture', 'Climate Change', 'Women Empowerment'];
        const skillOptions = ['Project Management', 'Finance', 'Engineering', 'Medical', 'Legal', 'Marketing', 'IT / Tech', 'Policy'];

        return (
            <div className="space-y-8 animate-fade-in">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-900">Interests & Expertise</h2>
                    <p className="text-slate-500 text-sm mt-1">Help us match you with the right projects.</p>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center"><Heart size={16} className="mr-2 text-bd-red"/> Causes you care about</label>
                    <div className="flex flex-wrap gap-2">
                        {interestOptions.map(opt => (
                            <button
                                key={opt}
                                onClick={() => toggleSelection(formData.interests, opt, 'interests')}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                    formData.interests.includes(opt)
                                    ? 'bg-bd-green text-white shadow-md transform scale-105'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center"><Zap size={16} className="mr-2 text-yellow-500"/> Skills you can contribute</label>
                    <div className="flex flex-wrap gap-2">
                        {skillOptions.map(opt => (
                            <button
                                key={opt}
                                onClick={() => toggleSelection(formData.skills, opt, 'skills')}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                    formData.skills.includes(opt)
                                    ? 'bg-indigo-600 text-white shadow-md transform scale-105'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const renderIntentStep = () => {
        const intents = [
            { id: 'funding', label: 'Direct Funding', desc: 'Donate to verified campaigns.' },
            { id: 'mentorship', label: 'Mentorship', desc: 'Guide local teams with expertise.' },
            { id: 'partnership', label: 'Partnership', desc: 'Connect organizations strategically.' },
            { id: 'volunteering', label: 'Volunteering', desc: 'Offer time and skills remotely.' }
        ];

        return (
            <div className="space-y-6 animate-fade-in">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-900">How do you want to help?</h2>
                    <p className="text-slate-500 text-sm mt-1">Select all that apply.</p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {intents.map((item) => (
                        <div 
                            key={item.id}
                            onClick={() => toggleSelection(formData.intents, item.id, 'intents')}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center ${
                                formData.intents.includes(item.id)
                                ? 'border-bd-green bg-green-50'
                                : 'border-slate-100 hover:border-slate-200 bg-white'
                            }`}
                        >
                            <div className={`w-6 h-6 rounded border flex items-center justify-center mr-4 ${
                                formData.intents.includes(item.id) ? 'bg-bd-green border-bd-green' : 'border-slate-300 bg-white'
                            }`}>
                                {formData.intents.includes(item.id) && <CheckCircle2 size={16} className="text-white" />}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">{item.label}</h4>
                                <p className="text-xs text-slate-500">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderCompleteStep = () => (
        <div className="text-center py-10 space-y-6 animate-fade-in">
            <div className="relative mx-auto w-24 h-24">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-sm">
                    <CheckCircle2 size={40} />
                </div>
                {formData.avatarUrl && (
                    <img 
                        src={formData.avatarUrl} 
                        alt="Profile" 
                        className="absolute bottom-0 right-0 w-10 h-10 rounded-full border-2 border-white shadow-md object-cover"
                    />
                )}
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">You're all set!</h2>
                <p className="text-slate-600 max-w-md mx-auto">
                    Your profile is currently <span className="font-bold text-orange-600">Pending Approval</span>. 
                    You can access the dashboard, but some features will be restricted until an admin verifies your account.
                </p>
            </div>
            <button 
                onClick={() => navigate('/dashboard')}
                className="px-8 py-3 bg-bd-green text-white font-bold rounded-xl hover:bg-bd-teal shadow-lg hover:shadow-xl transition-all flex items-center justify-center mx-auto"
            >
                Go to Dashboard <ArrowRight size={20} className="ml-2" />
            </button>
        </div>
    );

    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            {renderStepIndicator()}
            
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
                {currentStep === 'role' && renderRoleStep()}
                {currentStep === 'profile' && renderProfileStep()}
                {currentStep === 'interests' && renderInterestsStep()}
                {currentStep === 'intent' && renderIntentStep()}
                {currentStep === 'complete' && renderCompleteStep()}

                {/* Navigation Buttons */}
                {currentStep !== 'complete' && (
                    <div className="flex justify-between pt-8 mt-4 border-t border-slate-100">
                        {currentStep !== 'role' ? (
                            <button 
                                onClick={handleBack}
                                className="px-6 py-2 text-slate-500 font-medium hover:text-slate-800 flex items-center"
                            >
                                <ArrowLeft size={18} className="mr-2" /> Back
                            </button>
                        ) : <div></div>}
                        
                        <button 
                            onClick={handleNext}
                            disabled={currentStep === 'profile' && !formData.name} // Simple validation example
                            className="px-8 py-2 bg-bd-green text-white font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-bd-teal transition-colors flex items-center shadow-md"
                        >
                            {currentStep === 'intent' ? 'Finish' : 'Continue'}
                            {currentStep !== 'intent' && <ArrowRight size={18} className="ml-2" />}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};