const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const getActiveStories = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('stories')
            .select(`
                *,
                user:users(id, name, profile_image)
            `)
            .gt('expires_at', new Date().toISOString())
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createStory = async (req, res) => {
    const { user_id, media_url, media_type } = req.body;
    try {
        const { data, error } = await supabase
            .from('stories')
            .insert([{ user_id, media_url, media_type }])
            .select()
            .single();

        if (error) throw error;
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteStory = async (req, res) => {
    const { id } = req.params;
    try {
        const { error } = await supabase
            .from('stories')
            .delete()
            .eq('id', id);

        if (error) throw error;
        res.status(200).json({ message: 'Story deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getActiveStories, createStory, deleteStory };
