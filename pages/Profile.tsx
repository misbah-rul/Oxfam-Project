import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Mail, Building, Award, Edit, Save, X, Camera, Plus, Clock, AlertCircle } from 'lucide-react';

export const Profile = () => {
    const { currentUser, updateUserProfile } = useApp();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        organization: '',
        interests: [] as string[],
        avatarUrl: ''
    });
    const [newInterest, setNewInterest] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (currentUser) {
            setFormData({
                name: currentUser.name || '',
                location: currentUser.location || '',
                organization: currentUser.organization || '',
                interests: currentUser.interests || [],
                avatarUrl: currentUser.avatarUrl || ''
            });
        }
    }, [currentUser]);

    if (!currentUser) return <div className="p-8 text-center">Please log in to view profile.</div>;

    const handleSave = () => {
        updateUserProfile({
            name: formData.name,
            location: formData.location,
            organization: formData.organization,
            interests: formData.interests,
            avatarUrl: formData.avatarUrl
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        // Reset form data to current user state
        setFormData({
            name: currentUser.name || '',
            location: currentUser.location || '',
            organization: currentUser.organization || '',
            interests: currentUser.interests || [],
            avatarUrl: currentUser.avatarUrl || ''
        });
        setIsEditing(false);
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

    const addInterest = () => {
        if (newInterest && !formData.interests.includes(newInterest)) {
            setFormData(prev => ({ ...prev, interests: [...prev.interests, newInterest] }));
            setNewInterest('');
        }
    };

    const removeInterest = (interest: string) => {
        setFormData(prev => ({ ...prev, interests: prev.interests.filter(i => i !== interest) }));
    };

    const StatusBadge = () => {
        if (currentUser.status === 'approved') {
            return (
                <div className="flex items-center space-x-3 text-green-600 bg-green-50 p-3 rounded-lg w-full">
                    <Award size={20} />
                    <div>
                        <span className="font-bold block text-sm">Account Approved</span>
                        <span className="text-xs opacity-80">Full access granted</span>
                    </div>
                </div>
            );
        } else if (currentUser.status === 'rejected') {
             return (
                <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-3 rounded-lg w-full">
                    <AlertCircle size={20} />
                    <div>
                        <span className="font-bold block text-sm">Account Rejected</span>
                        <span className="text-xs opacity-80">Please contact support</span>
                    </div>
                </div>
            );
        } else {
             return (
                <div className="flex items-center space-x-3 text-orange-600 bg-orange-50 p-3 rounded-lg w-full">
                    <Clock size={20} />
                    <div>
                        <span className="font-bold block text-sm">Pending Approval</span>
                        <span className="text-xs opacity-80">Restricted access</span>
                    </div>
                </div>
            );
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                <div className="h-32 bg-bd-green/10"></div>
                
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                        <div className="relative group">
                            <img 
                                src={isEditing ? formData.avatarUrl : currentUser.avatarUrl} 
                                alt={currentUser.name} 
                                className="w-24 h-24 rounded-full border-4 border-white bg-white object-cover"
                            />
                            {isEditing && (
                                <button 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-white"
                                >
                                    <Camera size={24} />
                                </button>
                            )}
                            <input 
                                type="file" 
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                className="hidden" 
                                accept="image/*"
                            />
                        </div>

                        {!isEditing ? (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="flex items-center space-x-2 text-sm text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
                            >
                                <Edit size={14} /> <span>Edit Profile</span>
                            </button>
                        ) : (
                            <div className="flex space-x-2">
                                <button 
                                    onClick={handleCancel}
                                    className="flex items-center space-x-2 text-sm text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                                >
                                    <X size={14} /> <span>Cancel</span>
                                </button>
                                <button 
                                    onClick={handleSave}
                                    className="flex items-center space-x-2 text-sm text-white bg-bd-green px-3 py-1.5 rounded-lg hover:bg-bd-teal transition-colors shadow-sm"
                                >
                                    <Save size={14} /> <span>Save Changes</span>
                                </button>
                            </div>
                        )}
                    </div>
                    
                    <div>
                        {isEditing ? (
                            <div className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                                    <input 
                                        type="text" 
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Organization</label>
                                    <input 
                                        type="text" 
                                        value={formData.organization}
                                        onChange={e => setFormData({...formData, organization: e.target.value})}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Location</label>
                                    <input 
                                        type="text" 
                                        value={formData.location}
                                        onChange={e => setFormData({...formData, location: e.target.value})}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                                    />
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center space-x-2">
                                     <h1 className="text-2xl font-bold text-slate-900">{currentUser.name}</h1>
                                     {currentUser.verified && <span title="Identity Verified"><Award size={18} className="text-blue-500" /></span>}
                                </div>
                                <p className="text-slate-500 font-medium">{currentUser.organization || 'Independent Member'}</p>
                                
                                <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">
                                    <div className="flex items-center">
                                        <MapPin size={16} className="mr-1.5 text-slate-400" />
                                        {currentUser.location || 'Location not set'}
                                    </div>
                                     <div className="flex items-center">
                                        <Mail size={16} className="mr-1.5 text-slate-400" />
                                        {currentUser.email}
                                    </div>
                                     <div className="flex items-center">
                                        <Building size={16} className="mr-1.5 text-slate-400" />
                                        {currentUser.role === 'diaspora' ? 'Diaspora' : 'Local Partner'}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-lg text-slate-900 mb-4">About</h3>
                        <p className="text-slate-600 leading-relaxed">
                            {currentUser.role === 'diaspora' 
                                ? "Passionate about education and technology access in rural Bangladesh. Looking to partner with transparent organizations that focus on sustainable skill development."
                                : "Dedicated to improving local infrastructure and health outcomes. We have been working in the Sylhet region for over 10 years."}
                        </p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-lg text-slate-900 mb-4">Impact Interests</h3>
                        {isEditing ? (
                            <div className="space-y-3">
                                <div className="flex flex-wrap gap-2">
                                    {formData.interests.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm flex items-center">
                                            {tag}
                                            <button onClick={() => removeInterest(tag)} className="ml-2 text-slate-400 hover:text-red-500"><X size={12}/></button>
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input 
                                        type="text" 
                                        value={newInterest}
                                        onChange={e => setNewInterest(e.target.value)}
                                        onKeyDown={e => e.key === 'Enter' && addInterest()}
                                        placeholder="Add interest..."
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-bd-green focus:border-bd-green"
                                    />
                                    <button 
                                        onClick={addInterest}
                                        className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {currentUser.interests && currentUser.interests.length > 0 ? (
                                    currentUser.interests.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                                            {tag}
                                        </span>
                                    ))
                                ) : (
                                    <span className="text-slate-400 text-sm italic">No interests listed.</span>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">Account Status</h3>
                        
                        <StatusBadge />

                        {currentUser.status === 'approved' && (
                            <div className="mt-4 text-xs text-slate-500">
                                Verified on Oct 24, 2023 via Admin Check
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
