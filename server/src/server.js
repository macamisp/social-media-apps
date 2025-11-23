const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const userRoutes = require('./routes/userRoutes');
const friendRoutes = require('./routes/friendRoutes');
const reelRoutes = require('./routes/reelRoutes');
const storyRoutes = require('./routes/storyRoutes');

app.use('/api/users', userRoutes);
app.use('/api/friends', friendRoutes);
app.use('/api/reels', reelRoutes);
app.use('/api/stories', storyRoutes);

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on("join_room", (data) => {
        socket.join(data);
        console.log(`User with ID: ${socket.id} joined room: ${data}`);
    });

    socket.on("sendMessage", async (data) => {
        // Save message to Supabase
        try {
            const { error } = await supabase
                .from('messages')
                .insert([
                    {
                        sender_id: data.senderId,
                        receiver_id: data.receiverId,
                        text: data.text,
                        created_at: new Date()
                    }
                ]);

            if (error) console.error('Error saving message:', error);
        } catch (err) {
            console.error('Server error saving message:', err);
        }

        // Broadcast to the room
        socket.to(data.room).emit("receiveMessage", data);
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected", socket.id);
    });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`);
});
