import React from 'react';

const UserCard = ({ user, actionLabel, onAction, actionStyle = 'primary' }) => {
    const buttonStyles = {
        primary: 'bg-primary hover:bg-blue-600 text-white',
        secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
        success: 'bg-green-500 hover:bg-green-600 text-white'
    };

    return (
        <div className="card group">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl overflow-hidden ring-2 ring-white shadow-lg">
                        {user.profile_image ? (
                            <img src={user.profile_image} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            user.name.charAt(0).toUpperCase()
                        )}
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{user.name}</h3>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        {user.bio && <p className="text-xs text-gray-400 mt-1">{user.bio}</p>}
                    </div>
                </div>
                <button
                    onClick={() => onAction(user)}
                    className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${actionStyle === 'primary' ? 'btn-primary' :
                            actionStyle === 'success' ? 'btn-secondary' :
                                'bg-gray-200 hover:bg-gray-300 text-gray-800'
                        }`}
                >
                    {actionLabel}
                </button>
            </div>
        </div>
    );
};

export default UserCard;
