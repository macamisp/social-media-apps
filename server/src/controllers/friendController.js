const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const sendFriendRequest = async (req, res) => {
    const { requesterId, receiverId } = req.body;
    try {
        const { data, error } = await supabase
            .from('friends')
            .insert([
                { requester_id: requesterId, receiver_id: receiverId, status: 'pending' }
            ]);

        if (error) throw error;

        res.status(201).json({ message: 'Friend request sent', data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const acceptFriendRequest = async (req, res) => {
    const { requestId } = req.body;
    try {
        const { data, error } = await supabase
            .from('friends')
            .update({ status: 'accepted' })
            .eq('id', requestId);

        if (error) throw error;

        res.status(200).json({ message: 'Friend request accepted', data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getFriends = async (req, res) => {
    const { userId } = req.params;
    try {
        // Fetch where user is requester OR receiver AND status is accepted
        const { data, error } = await supabase
            .from('friends')
            .select(`
        id,
        status,
        requester:requester_id(id, name, profile_image),
        receiver:receiver_id(id, name, profile_image)
      `)
            .or(`requester_id.eq.${userId},receiver_id.eq.${userId}`)
            .eq('status', 'accepted');

        if (error) throw error;

        // Format data to return just the friend's profile
        const friends = data.map(friendship => {
            return friendship.requester.id === userId ? friendship.receiver : friendship.requester;
        });

        res.status(200).json(friends);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPendingRequests = async (req, res) => {
    const { userId } = req.params;
    try {
        const { data, error } = await supabase
            .from('friends')
            .select(`
        id,
        status,
        requester:requester_id(id, name, profile_image)
      `)
            .eq('receiver_id', userId)
            .eq('status', 'pending');

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { sendFriendRequest, acceptFriendRequest, getFriends, getPendingRequests };
