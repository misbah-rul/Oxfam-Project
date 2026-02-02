import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Calendar, MapPin, Video, ArrowLeft, Clock, UserCheck, Share2, Users, Check } from 'lucide-react';

export const EventDetails = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const { events, currentUser, rsvpEvent } = useApp();
    const [showToast, setShowToast] = useState(false);

    const event = events.find(e => e.id === eventId);

    if (!event) return <div className="p-20 text-center">Event not found</div>;

    const isRsvp = currentUser?.rsvpEventIds?.includes(event.id);

    const handleRsvp = () => {
        if (!currentUser) {
            navigate('/login');
            return;
        }
        if (!isRsvp) {
            rsvpEvent(event.id);
        }
    };

    const handleShare = async () => {
        const shareData = {
            title: event.title,
            text: `Check out this event: ${event.title}`,
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.error('Error sharing:', err);
            }
        } else {
            try {
                await navigator.clipboard.writeText(window.location.href);
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto animate-fade-in pb-20 relative">
            <button onClick={() => navigate('/events')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium">
                <ArrowLeft size={18} className="mr-2" /> Back to Events
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="h-64 md:h-80 w-full relative">
                    <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-sm font-bold text-slate-800 shadow-sm uppercase tracking-wide">
                        {event.type} Event
                    </div>
                </div>

                <div className="p-8 md:p-10">
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Left: Info */}
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-slate-900 mb-4">{event.title}</h1>
                            
                            <div className="flex flex-col gap-3 mb-8">
                                <div className="flex items-center text-slate-600">
                                    <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center mr-4 text-bd-green">
                                        <Calendar size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">Date</p>
                                        <p className="text-sm">{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    </div>
                                </div>
                                <div className="flex items-center text-slate-600">
                                    <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center mr-4 text-bd-green">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">Time</p>
                                        <p className="text-sm">{event.time}</p>
                                    </div>
                                </div>
                                <div className="flex items-center text-slate-600">
                                    <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center mr-4 text-bd-green">
                                        {event.type === 'online' ? <Video size={20} /> : <MapPin size={20} />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">Location</p>
                                        <p className="text-sm">{event.location}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="prose prose-slate max-w-none">
                                <h3 className="text-lg font-bold text-slate-900">About this event</h3>
                                <p>{event.description}</p>
                            </div>
                            
                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <h4 className="text-sm font-bold text-slate-900 mb-3">Organized by</h4>
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold mr-3">
                                        {event.organizer.charAt(0)}
                                    </div>
                                    <span className="text-slate-700 font-medium">{event.organizer}</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Action */}
                        <div className="md:w-72 flex-shrink-0">
                            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 sticky top-24">
                                <div className="text-center mb-6">
                                    <p className="text-2xl font-bold text-slate-900">{event.attendees}</p>
                                    <p className="text-sm text-slate-500">people going</p>
                                </div>

                                {isRsvp ? (
                                    <button disabled className="w-full py-3 bg-green-100 text-green-700 rounded-xl font-bold flex items-center justify-center mb-3 cursor-default">
                                        <UserCheck size={20} className="mr-2" /> Going
                                    </button>
                                ) : (
                                    <button 
                                        onClick={handleRsvp}
                                        className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors mb-3 shadow-md"
                                    >
                                        Join Event
                                    </button>
                                )}

                                <button 
                                    onClick={handleShare}
                                    className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-100 transition-colors flex items-center justify-center"
                                >
                                    <Share2 size={16} className="mr-2" /> Share
                                </button>
                                
                                <div className="mt-6 pt-6 border-t border-slate-200">
                                    <p className="text-xs text-center text-slate-500">
                                        {event.type === 'online' 
                                            ? 'Link will be visible after RSVP' 
                                            : 'Address details visible to attendees'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {showToast && (
                <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-xl flex items-center space-x-2 animate-fade-in z-50">
                    <div className="bg-green-500 rounded-full p-1">
                        <Check size={12} className="text-white" />
                    </div>
                    <span className="text-sm font-medium">Link copied to clipboard</span>
                </div>
            )}
        </div>
    );
};