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
        <div className="container mx-auto p-4 space-y-8">

            {/* Pending Requests Section */}
            {requests.length > 0 && (
                <section>
                    <h2 className="text-xl font-bold mb-4 text-gray-800">Friend Requests</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
            <section>
                <h2 className="text-xl font-bold mb-4 text-gray-800">My Friends</h2>
                {friends.length === 0 ? (
                    <p className="text-gray-500">You haven't added any friends yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
    );
};

export default Friends;
