import React from 'react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm p-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-primary">SocialApp</h1>
                <button onClick={handleLogout} className="text-gray-600 hover:text-red-500">
                    Logout
                </button>
            </nav>
            <div className="container mx-auto p-4">
                <h2 className="text-2xl font-semibold mb-4">Feed</h2>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <p className="text-gray-500">No posts yet.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
