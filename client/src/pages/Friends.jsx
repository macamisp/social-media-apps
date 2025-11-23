import React, { useEffect, useState } from 'react';
import { getFriends, getPendingRequests, acceptFriendRequest } from '../services/friendService';
import { supabase } from '../supabaseClient';
import UserCard from '../components/UserCard';

const Friends = () => {
    const [friends, setFriends] = useState([]);
    const [requests, setRequests] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                setCurrentUser(user);

                if (user) {
                    const friendsList = await getFriends(user.id);
                    setFriends(friendsList);

                    const pendingList = await getPendingRequests(user.id);
                    setRequests(pendingList);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    const handleAccept = async (request) => {
        try {
            await acceptFriendRequest(request.id);
            alert('Friend request accepted!');

            // Refresh lists
            const friendsList = await getFriends(currentUser.id);
            setFriends(friendsList);

            const pendingList = await getPendingRequests(currentUser.id);
            setRequests(pendingList);
        } catch (error) {
            console.error('Error accepting request:', error);
            alert('Failed to accept request');
        }
    };

    return (
        <div className="min-h-screen">
            <nav className="glass-white shadow-lg sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            SocialConnect
                        </h1>
                        <a href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                            ← Back to Home
                        </a>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-8 space-y-8">
                <div className="animate-fadeIn">
                    <h2 className="text-3xl font-bold text-white mb-2">My Connections</h2>
                    <p className="text-white/80">Manage your friends and friend requests</p>
                </div>

                {/* Pending Requests Section */}
                {requests.length > 0 && (
                    <section className="animate-fadeIn">
                        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            Friend Requests
                            <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">{requests.length}</span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {requests.map(req => (
                                <UserCard
                                    key={req.id}
                                    user={req.requester}
                                    actionLabel="Accept"
                                    actionStyle="success"
                                    onAction={() => handleAccept(req)}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Friends List Section */}
                <section className="animate-fadeIn">
                    <h3 className="text-2xl font-bold text-white mb-4">My Friends</h3>
                    {friends.length === 0 ? (
                        <div className="card text-center py-12">
                            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            <p className="text-gray-500 text-lg">No friends yet</p>
                            <p className="text-gray-400 text-sm mt-2">Start connecting with people to build your network</p>
                            <a href="/find-users" className="inline-block mt-4 btn-primary">
                                Find Friends
                            </a>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {friends.map(friend => (
                                <UserCard
                                    key={friend.id}
                                    user={friend}
                                    actionLabel="Message"
                                    actionStyle="secondary"
                                    onAction={() => alert('Chat feature coming soon!')}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Friends;
