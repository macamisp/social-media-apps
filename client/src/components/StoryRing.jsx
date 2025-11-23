import React from 'react';

const StoryRing = ({ user, hasStory, onClick }) => {
    return (
        <div className="flex flex-col items-center gap-2 cursor-pointer" onClick={onClick}>
            <div className={`${hasStory ? 'story-ring' : 'story-ring-viewed'} animate-pulse`}>
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden">
                    {user.profile_image ? (
                        <img src={user.profile_image} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>
            </div>
            <p className="text-xs text-white font-medium truncate w-20 text-center">
                {user.name?.split(' ')[0]}
            </p>
        </div>
    );
};

export default StoryRing;
