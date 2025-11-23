import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import { uploadImage, getUniqueFilePath } from '../services/uploadService';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [profileImage, setProfileImage] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const profileInputRef = useRef(null);
    const coverInputRef = useRef(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data: { user: authUser } } = await supabase.auth.getUser();
                if (!authUser) {
                    navigate('/login');
                    return;
                }

                const { data, error } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', authUser.id)
                    .single();

                if (error) throw error;

                setUser(data);
                setName(data.name || '');
                setBio(data.bio || '');
                setProfileImage(data.profile_image || '');
                setCoverImage(data.cover_image || '');
            } catch (error) {
                console.error('Error fetching profile:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleProfileImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            return;
        }

        setUploading(true);
        try {
            const filePath = getUniqueFilePath(user.id, 'profile-');
            const publicUrl = await uploadImage(file, 'avatars', filePath);

            const { error } = await supabase
                .from('users')
                .update({ profile_image: publicUrl })
                .eq('id', user.id);

            if (error) throw error;

            setProfileImage(publicUrl);
            alert('Profile picture updated!');
        } catch (error) {
            console.error('Error uploading profile image:', error);
            alert('Failed to upload profile picture');
        } finally {
            setUploading(false);
        }
    };

    const handleCoverImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            return;
        }

        setUploading(true);
        try {
            const filePath = getUniqueFilePath(user.id, 'cover-');
            const publicUrl = await uploadImage(file, 'covers', filePath);

            const { error } = await supabase
                .from('users')
                .update({ cover_image: publicUrl })
                .eq('id', user.id);

            if (error) throw error;

            setCoverImage(publicUrl);
            alert('Cover photo updated!');
        } catch (error) {
            console.error('Error uploading cover image:', error);
            alert('Failed to upload cover photo');
        } finally {
            setUploading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const { error } = await supabase
                .from('users')
                .update({ name, bio })
                .eq('id', user.id);

            if (error) throw error;

            alert('Profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
        );
    }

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
                <div className="max-w-4xl mx-auto">
                    {/* Cover Photo */}
                    <div className="relative h-64 rounded-t-3xl overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500 group">
                        {coverImage ? (
                            <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <p className="text-white text-lg">No cover photo</p>
                            </div>
                        )}
                        <button
                            onClick={() => coverInputRef.current?.click()}
                            disabled={uploading}
                            className="absolute bottom-4 right-4 bg-white/90 hover:bg-white px-4 py-2 rounded-xl font-medium transition-all opacity-0 group-hover:opacity-100"
                        >
                            {uploading ? 'Uploading...' : 'Change Cover'}
                        </button>
                        <input
                            ref={coverInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleCoverImageUpload}
                            className="hidden"
                        />
                    </div>

                    {/* Profile Card */}
                    <div className="card -mt-20 relative">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                            {/* Profile Picture */}
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-5xl shadow-2xl overflow-hidden ring-4 ring-white">
                                    {profileImage ? (
                                        <img src={profileImage} alt={user?.name} className="w-full h-full object-cover" />
                                    ) : (
                                        user?.name?.charAt(0).toUpperCase() || 'U'
                                    )}
                                </div>
                                <button
                                    onClick={() => profileInputRef.current?.click()}
                                    disabled={uploading}
                                    className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg transition-all"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </button>
                                <input
                                    ref={profileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfileImageUpload}
                                    className="hidden"
                                />
                            </div>

                            {/* User Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-3xl font-bold text-gray-900">{user?.name}</h2>
                                <p className="text-gray-600">{user?.email}</p>
                                <div className="flex gap-6 mt-4 justify-center md:justify-start">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900">0</p>
                                        <p className="text-sm text-gray-600">Posts</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900">0</p>
                                        <p className="text-sm text-gray-600">Followers</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900">0</p>
                                        <p className="text-sm text-gray-600">Following</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Bio
                                </label>
                                <textarea
                                    className="input-field resize-none"
                                    rows="4"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    placeholder="Tell us about yourself..."
                                    maxLength={150}
                                />
                                <p className="text-xs text-gray-500 mt-1">{bio.length}/150 characters</p>
                            </div>

                            <div className="flex gap-4">
                                <button type="submit" className="flex-1 btn-primary">
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-xl transition-all duration-200"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
