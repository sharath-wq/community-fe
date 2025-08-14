'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Search,
    Send,
    Paperclip,
    Smile,
    Phone,
    Video,
    MoreVertical,
    ArrowLeft,
    MessageSquare,
    Bell,
    Settings,
    User,
} from 'lucide-react';

interface Message {
    id: string;
    content: string;
    timestamp: string;
    isOwn: boolean;
    status: 'sent' | 'delivered' | 'read';
}

interface Chat {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    unreadCount: number;
    isOnline: boolean;
}

export default function MessagesPage() {
    const [selectedChat, setSelectedChat] = useState<string | null>(null);
    const [message, setMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    // Sample chat data
    const chats: Chat[] = [
        {
            id: '1',
            name: 'Sarah Chen',
            avatar: '/professional-woman-diverse.png',
            lastMessage: 'Thanks for the help with the API integration!',
            timestamp: '2 min ago',
            unreadCount: 2,
            isOnline: true,
        },
        {
            id: '2',
            name: 'Mike Johnson',
            avatar: '/professional-man.png',
            lastMessage: 'Can you review my pull request?',
            timestamp: '1 hour ago',
            unreadCount: 0,
            isOnline: true,
        },
        {
            id: '3',
            name: 'Emily Rodriguez',
            avatar: '/professional-person.png',
            lastMessage: 'The deployment went smoothly',
            timestamp: '3 hours ago',
            unreadCount: 1,
            isOnline: false,
        },
        {
            id: '4',
            name: 'David Kim',
            avatar: '/professional-woman-developer.png',
            lastMessage: "Let's schedule a meeting for tomorrow",
            timestamp: 'Yesterday',
            unreadCount: 0,
            isOnline: false,
        },
    ];

    // Sample messages for selected chat
    const messages: Message[] = [
        {
            id: '1',
            content: 'Hey! I saw your question about the database schema. I think I can help.',
            timestamp: '10:30 AM',
            isOwn: false,
            status: 'read',
        },
        {
            id: '2',
            content: "That would be great! I'm having trouble with the user relationships table.",
            timestamp: '10:32 AM',
            isOwn: true,
            status: 'read',
        },
        {
            id: '3',
            content: 'I can share some examples from our previous project. Let me send you the schema file.',
            timestamp: '10:35 AM',
            isOwn: false,
            status: 'read',
        },
        {
            id: '4',
            content: 'Thanks for the help with the API integration!',
            timestamp: '10:45 AM',
            isOwn: false,
            status: 'delivered',
        },
    ];

    const handleSendMessage = () => {
        if (message.trim()) {
            // Handle message sending logic here
            console.log('Sending message:', message);
            setMessage('');
        }
    };

    const selectedChatData = chats.find((chat) => chat.id === selectedChat);

    return (
        <div className='flex flex-col h-[93vh] bg-gray-50'>
            <div className='flex flex-1 overflow-hidden'>
                {/* Chat List Sidebar */}
                <div className='w-110 bg-white border-r border-gray-200 flex flex-col'>
                    {/* Search */}
                    <div className='p-4 border-b border-gray-200'>
                        <div className='relative'>
                            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                            <Input
                                placeholder='Search conversations...'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className='pl-10'
                            />
                        </div>
                    </div>

                    {/* Chat List */}
                    <ScrollArea className='flex-1'>
                        <div className='p-2'>
                            {chats.map((chat) => (
                                <Card
                                    key={chat.id}
                                    className={`p-3 mb-2 cursor-pointer transition-colors hover:bg-gray-50 ${
                                        selectedChat === chat.id ? 'bg-blue-50 border-blue-200' : ''
                                    }`}
                                    onClick={() => setSelectedChat(chat.id)}
                                >
                                    <div className='flex items-center space-x-3'>
                                        <div className='relative'>
                                            <Avatar className='w-10 h-10'>
                                                <AvatarImage src={chat.avatar || '/placeholder.svg'} alt={chat.name} />
                                                <AvatarFallback>
                                                    {chat.name
                                                        .split(' ')
                                                        .map((n) => n[0])
                                                        .join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            {chat.isOnline && (
                                                <div className='absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white' />
                                            )}
                                        </div>
                                        <div className='flex-1 min-w-0'>
                                            <div className='flex items-center justify-between'>
                                                <h3 className='font-medium text-gray-900 truncate'>{chat.name}</h3>
                                                <span className='text-xs text-gray-500'>{chat.timestamp}</span>
                                            </div>
                                            <p className='text-sm text-gray-600 truncate'>{chat.lastMessage}</p>
                                        </div>
                                        {chat.unreadCount > 0 && (
                                            <Badge className='bg-blue-600 text-white text-xs px-2 py-1'>
                                                {chat.unreadCount}
                                            </Badge>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                {/* Chat Area */}
                <div className='flex-1 flex flex-col'>
                    {selectedChat ? (
                        <>
                            {/* Chat Header */}
                            <div className='bg-white border-b border-gray-200 p-4'>
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center space-x-3'>
                                        <Button variant='ghost' size='sm' className='md:hidden'>
                                            <ArrowLeft className='w-4 h-4' />
                                        </Button>
                                        <div className='relative'>
                                            <Avatar className='w-10 h-10'>
                                                <AvatarImage
                                                    src={selectedChatData?.avatar || '/placeholder.svg'}
                                                    alt={selectedChatData?.name}
                                                />
                                                <AvatarFallback>
                                                    {selectedChatData?.name
                                                        .split(' ')
                                                        .map((n) => n[0])
                                                        .join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            {selectedChatData?.isOnline && (
                                                <div className='absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white' />
                                            )}
                                        </div>
                                        <div>
                                            <h2 className='font-semibold text-gray-900'>{selectedChatData?.name}</h2>
                                            <p className='text-sm text-gray-500'>
                                                {selectedChatData?.isOnline ? 'Online' : 'Last seen 2 hours ago'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className='flex items-center space-x-2'>
                                        <Button variant='ghost' size='sm'>
                                            <Phone className='w-4 h-4' />
                                        </Button>
                                        <Button variant='ghost' size='sm'>
                                            <Video className='w-4 h-4' />
                                        </Button>
                                        <Button variant='ghost' size='sm'>
                                            <MoreVertical className='w-4 h-4' />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Messages */}
                            <ScrollArea className='flex-1 p-4'>
                                <div className='space-y-4'>
                                    {messages.map((msg) => (
                                        <div key={msg.id} className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}>
                                            <div
                                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                                    msg.isOwn
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-white border border-gray-200 text-gray-900'
                                                }`}
                                            >
                                                <p className='text-sm'>{msg.content}</p>
                                                <div
                                                    className={`flex items-center justify-between mt-1 ${
                                                        msg.isOwn ? 'text-blue-100' : 'text-gray-500'
                                                    }`}
                                                >
                                                    <span className='text-xs'>{msg.timestamp}</span>
                                                    {msg.isOwn && (
                                                        <span className='text-xs ml-2'>
                                                            {msg.status === 'sent' && '✓'}
                                                            {msg.status === 'delivered' && '✓✓'}
                                                            {msg.status === 'read' && '✓✓'}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>

                            {/* Message Input */}
                            <div className='bg-white border-t border-gray-200 p-4'>
                                <div className='flex items-center space-x-2'>
                                    <Button variant='ghost' size='sm'>
                                        <Paperclip className='w-4 h-4' />
                                    </Button>
                                    <div className='flex-1 relative'>
                                        <Input
                                            placeholder='Type a message...'
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                            className='pr-10'
                                        />
                                        <Button
                                            variant='ghost'
                                            size='sm'
                                            className='absolute right-2 top-1/2 transform -translate-y-1/2'
                                        >
                                            <Smile className='w-4 h-4' />
                                        </Button>
                                    </div>
                                    <Button onClick={handleSendMessage} className='bg-blue-600 hover:bg-blue-700'>
                                        <Send className='w-4 h-4' />
                                    </Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        /* No Chat Selected */
                        <div className='flex-1 flex items-center justify-center bg-gray-50'>
                            <div className='text-center'>
                                <MessageSquare className='w-16 h-16 text-gray-400 mx-auto mb-4' />
                                <h3 className='text-lg font-medium text-gray-900 mb-2'>Select a conversation</h3>
                                <p className='text-gray-500'>Choose a conversation from the sidebar to start messaging</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
