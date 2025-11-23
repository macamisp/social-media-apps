import api from './api';

export const getAllUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

export const getUserProfile = async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
};
