import api from './api';

export const createReel = async (data) => {
    const response = await api.post('/reels', data);
    return response.data;
};

export const getAllReels = async () => {
    const response = await api.get('/reels');
    return response.data;
};

export const getUserReels = async (userId) => {
    const response = await api.get(`/reels/user/${userId}`);
    return response.data;
};

export const likeReel = async (reelId, userId) => {
    const response = await api.post(`/reels/${reelId}/like`, { userId });
    return response.data;
};

export const deleteReel = async (reelId) => {
    const response = await api.delete(`/reels/${reelId}`);
    return response.data;
};
