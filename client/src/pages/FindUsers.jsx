import React, { useEffect, useState } from 'react';
import { getAllUsers } from '../services/userService';
import { sendFriendRequest } from '../services/friendService';
import { supabase } from '../supabaseClient';
import UserCard from '../components/UserCard';

const FindUsers = () => {
    const [users, setUsers] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                setCurrentUser(user);

                const allUsers = await getAllUsers();
                // Filter out current user
                setUsers(allUsers.filter(u => u.id !== user.id));
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchUsers();
    }, []);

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
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Find Friends</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        actionLabel="Add Friend"
                        onAction={handleAddFriend}
                    />
                ))}
            </div>
        </div>
    );
};

export default FindUsers;
