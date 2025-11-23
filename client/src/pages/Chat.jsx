import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import io from 'socket.io-client';

const Chat = () => {
    const { friendId } = useParams();
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [friend, setFriend] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const socketRef = useRef(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) {
                    navigate('/login');
                    return;
                }
                setCurrentUser(user);

                // Fetch friend info
                const { data: friendData } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', friendId)
                    .single();
                setFriend(friendData);

                // Fetch messages
                const { data: messagesData } = await supabase
                    .from('messages')
                    .select('*')
                    .or(`and(sender_id.eq.${user.id},receiver_id.eq.${friendId}),and(sender_id.eq.${friendId},receiver_id.eq.${user.id})`)
                    .order('created_at', { ascending: true });

                setMessages(messagesData || []);

                // Initialize Socket.IO
                socketRef.current = io('http://localhost:3001');

                // Join chat room
                socketRef.current.emit('join-chat', { userId: user.id, friendId });

                // Listen for new messages
                socketRef.current.on('receive-message', (message) => {
                    if (
                        (message.sender_id === user.id && message.receiver_id === friendId) ||
                        (message.sender_id === friendId && message.receiver_id === user.id)
                    ) {
                        setMessages(prev => [...prev, message]);
                    }
                });

                // Listen for typing indicator
                socketRef.current.on('user-typing', ({ userId }) => {
                    if (userId === friendId) {
                        setIsTyping(true);
                        setTimeout(() => setIsTyping(false), 3000);
                    }
                });

            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
            }
        };
    }, [friendId, navigate]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleTyping = () => {
        if (socketRef.current) {
            socketRef.current.emit('typing', { userId: currentUser.id, friendId });
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentUser) return;

        try {
            const messageData = {
                sender_id: currentUser.id,
                receiver_id: friendId,
                text: newMessage,
                created_at: new Date().toISOString()
            };

            // Save to database
            const { data, error } = await supabase
                .from('messages')
                .insert([messageData])
                .select()
                .single();

            if (error) throw error;

            // Emit via Socket.IO for real-time delivery
            if (socketRef.current) {
                socketRef.current.emit('send-message', data);
            }

            setMessages([...messages, data]);
            setNewMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <nav className="glass-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/friends')}
                            className="text-gray-700 hover:text-blue-600 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold overflow-hidden">
                            {friend?.profile_image ? (
                                <img src={friend.profile_image} alt={friend.name} className="w-full h-full object-cover" />
                            ) : (
                                friend?.name?.charAt(0).toUpperCase()
                            )}
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900">{friend?.name}</h2>
                            <p className="text-sm text-gray-500">Online</p>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Messages */}
            <div className="flex-1 container mx-auto px-6 py-6 overflow-y-auto">
                <div className="space-y-4">
                    {messages.length === 0 ? (
                        <div className="text-center py-12">
                            <svg className="w-16 h-16 mx-auto text-white/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            <p className="text-white/80">No messages yet. Start the conversation!</p>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender_id === currentUser?.id ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                            >
                                <div className={`chat-bubble ${msg.sender_id === currentUser?.id ? 'chat-bubble-sent' : 'chat-bubble-received'}`}>
                                    <p>{msg.text}</p>
                                    <p className={`text-xs mt-1 ${msg.sender_id === currentUser?.id ? 'text-white/70' : 'text-gray-500'}`}>
                                        {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input */}
            <div className="glass-white border-t border-gray-200">
                <div className="container mx-auto px-6 py-4">
                    <form onSubmit={handleSend} className="flex gap-3">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 input-field"
                        />
                        <button
                            type="submit"
                            disabled={!newMessage.trim()}
                            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Chat;
