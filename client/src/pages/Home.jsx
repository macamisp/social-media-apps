import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import StoryRing from '../components/StoryRing';
import CreateStory from '../components/CreateStory';
import { getActiveStories } from '../services/storyService';

const Home = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [showCreateStory, setShowCreateStory] = useState(false);
    const [stories, setStories] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setCurrentUser(user);

            try {
                const storiesData = await getActiveStories();
                setStories(storiesData);
            } catch (error) {
                console.error('Error fetching stories:', error);
            }
        };
        fetchData();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    return (
        <div className="min-h-screen">
            <nav className="glass-white shadow-lg sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            SocialConnect
                        </h1>
                        <div className="flex items-center gap-6">
                            <a href="/find-users" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                                Find Friends
                            </a>
                            <a href="/friends" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                                My Friends
                            </a>
                            <a href="/profile" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                                Profile
                            </a>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors font-medium"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-8">
                <div className="mb-8 animate-fadeIn">
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
                    <p className="text-white/80">Connect with friends and share your moments</p>
                </div>

                {/* Stories Carousel */}
                <div className="mb-8">
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                        {/* Add Story Button */}
                        <div className="flex flex-col items-center gap-2 cursor-pointer" onClick={() => setShowCreateStory(true)}>
                            <div className="story-ring animate-pulse">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                            </div>
                            <p className="text-xs text-white font-medium">Your Story</p>
                        </div>

                        {/* Story Rings */}
                        {stories.map((story) => (
                            <StoryRing
                                key={story.id}
                                user={story.user}
                                hasStory={true}
                                onClick={() => alert('Story viewer coming soon!')}
                            />
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="card cursor-pointer" onClick={() => navigate('/find-users')}>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Find Friends</h3>
                                <p className="text-gray-600 text-sm">Discover new connections</p>
                            </div>
                        </div>
                    </div>

                    <div className="card cursor-pointer" onClick={() => navigate('/friends')}>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">My Friends</h3>
                                <p className="text-gray-600 text-sm">View your connections</p>
                            </div>
                        </div>
                    </div>

                    <div className="card cursor-pointer" onClick={() => navigate('/profile')}>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">My Profile</h3>
                                <p className="text-gray-600 text-sm">Edit your information</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-xl font-bold mb-4">Activity Feed</h3>
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                        <p className="text-gray-500 text-lg">No posts yet</p>
                        <p className="text-gray-400 text-sm mt-2">Start connecting with friends to see their updates</p>
                    </div>
                </div>
            </div>

            {/* Create Story Modal */}
            {showCreateStory && (
                <CreateStory
                    userId={currentUser?.id}
                    onClose={() => setShowCreateStory(false)}
                    onSuccess={async () => {
                        const storiesData = await getActiveStories();
                        setStories(storiesData);
                    }}
                />
            )}
        </div>
    );
};

export default Home;
