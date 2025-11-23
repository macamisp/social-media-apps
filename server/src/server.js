const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Supabase Client
const supabaseUrl = 'https://ffrnguzefggwyaeonvlo.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmcm5ndXplZmdnd3lhZW9udmxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4Njg5NDgsImV4cCI6MjA3OTQ0NDk0OH0.PpCvlhvOgxcm7jYUYS2H98ICoW2TNaHEAiBCm9fn88k';
const supabase = createClient(supabaseUrl, supabaseKey);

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
