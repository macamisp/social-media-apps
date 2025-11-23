import React, { useEffect, useState } from 'react';
import { getAllUsers } from '../services/userService';
import { sendFriendRequest } from '../services/friendService';
import { supabase } from '../supabaseClient';
import UserCard from '../components/UserCard';

const FindUsers = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                setCurrentUser(user);

                const allUsers = await getAllUsers();
                // Filter out current user
                const otherUsers = allUsers.filter(u => u.id !== user.id);
                setUsers(otherUsers);
                setFilteredUsers(otherUsers);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchUsers();
    }, []);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredUsers(users);
        } else {
            const filtered = users.filter(user =>
                user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.email?.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredUsers(filtered);
        }
    }, [searchQuery, users]);

    const handleAddFriend = async (user) => {
        try {
            await sendFriendRequest(currentUser.id, user.id);
            alert(`Friend request sent to ${user.name}`);
        } catch (error) {
            console.error('Error sending request:', error);
            alert('Failed to send request');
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

            <div className="container mx-auto px-6 py-8">
                <div className="mb-8 animate-fadeIn">
                    <h2 className="text-3xl font-bold text-white mb-2">Discover Friends</h2>
                    <p className="text-white/80">Connect with people and expand your network</p>
                </div>

                {/* Search Bar */}
                <div className="mb-6 animate-fadeIn">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input-field pl-12 pr-4"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center"
                            >
                                <svg className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                    {searchQuery && (
                        <p className="mt-2 text-sm text-white/70">
                            Found {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredUsers.length === 0 ? (
                        <div className="col-span-full card text-center py-12">
                            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <p className="text-gray-500 text-lg">
                                {searchQuery ? 'No users found matching your search' : 'No users found'}
                            </p>
                            <p className="text-gray-400 text-sm mt-2">
                                {searchQuery ? 'Try a different search term' : 'Check back later for new connections'}
                            </p>
                        </div>
                    ) : (
                        filteredUsers.map(user => (
                            <UserCard
                                key={user.id}
                                user={user}
                                actionLabel="Add Friend"
                                onAction={handleAddFriend}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default FindUsers;
