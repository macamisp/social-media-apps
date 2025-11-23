import api from './api';

export const createStory = async (data) => {
    const response = await api.post('/stories', data);
    return response.data;
};

export const getActiveStories = async () => {
    const response = await api.get('/stories');
    return response.data;
};

export const deleteStory = async (storyId) => {
    const response = await api.delete(`/stories/${storyId}`);
    return response.data;
};
