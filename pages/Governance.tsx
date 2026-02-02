import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, X, ShieldAlert } from 'lucide-react';

export const Governance = () => {
    const { projects, users, verifyProject, verifyUser, allUsers } = useApp();

    const pendingProjects = projects.filter(p => p.status === 'pending_verification');
    const pendingUsers = allUsers.filter(u => !u.verified);

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">Governance & Verification</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Pending Projects */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-800">Pending Project Approvals</h3>
                        <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">{pendingProjects.length}</span>
                    </div>
                    {pendingProjects.length === 0 ? (
                        <div className="p-8 text-center text-gray-400 text-sm">No pending projects.</div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {pendingProjects.map(p => (
                                <li key={p.id} className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h4 className="font-medium text-gray-900">{p.title}</h4>
                                            <p className="text-sm text-gray-500">{p.location} • {p.sector}</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-600 mb-3 bg-gray-50 p-2 rounded">{p.description}</p>
                                    <div className="flex space-x-2">
                                        <button 
                                            onClick={() => verifyProject(p.id)}
                                            className="flex-1 bg-green-50 text-green-700 text-xs font-semibold py-1.5 rounded hover:bg-green-100 flex items-center justify-center"
                                        >
                                            <Check size={14} className="mr-1"/> Approve
                                        </button>
                                        <button className="flex-1 bg-red-50 text-red-700 text-xs font-semibold py-1.5 rounded hover:bg-red-100 flex items-center justify-center">
                                            <X size={14} className="mr-1"/> Reject
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Pending Users */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-800">Pending User Verifications</h3>
                        <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">{pendingUsers.length}</span>
                    </div>
                     {pendingUsers.length === 0 ? (
                        <div className="p-8 text-center text-gray-400 text-sm">No pending user verifications.</div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {pendingUsers.map(u => (
                                <li key={u.id} className="p-4 flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">
                                            {u.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-sm text-gray-900">{u.name}</h4>
                                            <p className="text-xs text-gray-500">{u.role} • {u.organization || 'Individual'}</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => verifyUser(u.id)}
                                        className="text-green-600 hover:bg-green-50 p-1.5 rounded"
                                        title="Verify User"
                                    >
                                        <ShieldCheck size={18} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start space-x-3">
                <ShieldAlert className="text-blue-600 flex-shrink-0" size={20} />
                <div>
                    <h4 className="text-sm font-semibold text-blue-900">Governance Note</h4>
                    <p className="text-xs text-blue-800 mt-1">
                        All local development actors must submit NGO Bureau registration documents before verification status is granted. 
                        Diaspora users are vetted through LinkedIn and professional affiliation checks.
                    </p>
                </div>
            </div>
        </div>
    );
};

import { ShieldCheck } from 'lucide-react';