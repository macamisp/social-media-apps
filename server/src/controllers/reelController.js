const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const getAllReels = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('reels')
            .select(`
                *,
                user:users(id, name, profile_image)
            `)
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getUserReels = async (req, res) => {
    const { userId } = req.params;
    try {
        const { data, error } = await supabase
            .from('reels')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createReel = async (req, res) => {
    const { user_id, video_url, thumbnail_url, caption } = req.body;
    try {
        const { data, error } = await supabase
            .from('reels')
            .insert([{ user_id, video_url, thumbnail_url, caption }])
            .select()
            .single();

        if (error) throw error;
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const likeReel = async (req, res) => {
    const { id } = req.params;
    const { userId } = req.body;
    try {
        // Check if already liked
        const { data: existing } = await supabase
            .from('likes')
            .select('*')
            .eq('user_id', userId)
            .eq('reel_id', id)
            .single();

        if (existing) {
            // Unlike
            await supabase.from('likes').delete().eq('id', existing.id);
            await supabase.rpc('decrement_likes', { reel_id: id });
            res.status(200).json({ liked: false });
        } else {
            // Like
            await supabase.from('likes').insert([{ user_id: userId, reel_id: id }]);
            await supabase.rpc('increment_likes', { reel_id: id });
            res.status(200).json({ liked: true });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteReel = async (req, res) => {
    const { id } = req.params;
    try {
        const { error } = await supabase
            .from('reels')
            .delete()
            .eq('id', id);

        if (error) throw error;
        res.status(200).json({ message: 'Reel deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAllReels, getUserReels, createReel, likeReel, deleteReel };
