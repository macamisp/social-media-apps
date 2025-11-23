import api from './api';

export const sendFriendRequest = async (requesterId, receiverId) => {
    const response = await api.post('/friends/request', { requesterId, receiverId });
    return response.data;
};

export const acceptFriendRequest = async (requestId) => {
    const response = await api.put('/friends/accept', { requestId });
    return response.data;
};

export const getFriends = async (userId) => {
    const response = await api.get(`/friends/${userId}`);
    return response.data;
};

export const getPendingRequests = async (userId) => {
    const response = await api.get(`/friends/pending/${userId}`);
    return response.data;
};
