import React from 'react';

const UserCard = ({ user, actionLabel, onAction, actionStyle = 'primary' }) => {
    const buttonStyles = {
        primary: 'bg-primary hover:bg-blue-600 text-white',
        secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
        success: 'bg-green-500 hover:bg-green-600 text-white'
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold overflow-hidden">
                    {user.profile_image ? (
                        <img src={user.profile_image} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                        user.name.charAt(0).toUpperCase()
                    )}
                </div>
                <div>
                    <h3 className="font-medium text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                </div>
            </div>
            <button
                onClick={() => onAction(user)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition ${buttonStyles[actionStyle]}`}
            >
                {actionLabel}
            </button>
        </div>
    );
};

export default UserCard;
