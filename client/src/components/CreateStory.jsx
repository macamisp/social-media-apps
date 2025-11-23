import React, { useState, useRef } from 'react';
import { supabase } from '../supabaseClient';
import { uploadImage, uploadVideo, getUniqueFilePath } from '../services/uploadService';
import { createStory } from '../services/storyService';

const CreateStory = ({ userId, onClose, onSuccess }) => {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(null);
    const [mediaType, setMediaType] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file size (max 50MB for videos, 5MB for images)
        const maxSize = file.type.startsWith('video/') ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
        if (file.size > maxSize) {
            alert(`File size must be less than ${file.type.startsWith('video/') ? '50MB' : '5MB'}`);
            return;
        }

        setSelectedFile(file);
        setMediaType(file.type.startsWith('video/') ? 'video' : 'image');

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleUpload = async () => {
        if (!selectedFile || !userId) return;

        setUploading(true);
        try {
            const filePath = getUniqueFilePath(userId, 'story-');
            let publicUrl;

            if (mediaType === 'video') {
                publicUrl = await uploadVideo(selectedFile, 'stories', filePath);
            } else {
                publicUrl = await uploadImage(selectedFile, 'stories', filePath);
            }

            await createStory({
                user_id: userId,
                media_url: publicUrl,
                media_type: mediaType
            });

            alert('Story uploaded successfully!');
            onSuccess?.();
            onClose();
        } catch (error) {
            console.error('Error uploading story:', error);
            alert('Failed to upload story');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="glass-white rounded-3xl p-6 max-w-md w-full animate-scaleIn">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                        Create Story
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {!preview ? (
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center cursor-pointer hover:border-purple-500 transition-colors"
                    >
                        <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="text-gray-600 font-medium">Click to upload photo or video</p>
                        <p className="text-sm text-gray-400 mt-2">Max 5MB for images, 50MB for videos</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="relative rounded-2xl overflow-hidden bg-black">
                            {mediaType === 'video' ? (
                                <video src={preview} controls className="w-full max-h-96" />
                            ) : (
                                <img src={preview} alt="Preview" className="w-full max-h-96 object-contain" />
                            )}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setPreview(null);
                                    setSelectedFile(null);
                                    setMediaType(null);
                                }}
                                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-xl transition-all"
                            >
                                Change
                            </button>
                            <button
                                onClick={handleUpload}
                                disabled={uploading}
                                className="flex-1 btn-primary disabled:opacity-50"
                            >
                                {uploading ? 'Uploading...' : 'Post Story'}
                            </button>
                        </div>
                    </div>
                )}

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                />
            </div>
        </div>
    );
};

export default CreateStory;
