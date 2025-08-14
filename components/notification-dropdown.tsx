'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Bell, MessageSquare, CheckCircle2, UserPlus, Clock, Settings } from 'lucide-react';

const notifications = [
    {
        id: 1,
        type: 'answer',
        title: 'New answer on your question',
        message: 'Mike Rodriguez answered your question about React component testing',
        timestamp: '5 minutes ago',
        isRead: false,
        avatar: '/professional-man.png',
        author: 'Mike Rodriguez',
    },
    {
        id: 2,
        type: 'accepted',
        title: 'Answer accepted',
        message: 'Sarah Chen accepted your answer about SSL certificates',
        timestamp: '1 hour ago',
        isRead: false,
        avatar: '/professional-woman-diverse.png',
        author: 'Sarah Chen',
    },
    {
        id: 3,
        type: 'follow',
        title: 'New follower',
        message: 'Alex Thompson started following you',
        timestamp: '2 hours ago',
        isRead: true,
        avatar: '/professional-person.png',
        author: 'Alex Thompson',
    },
    {
        id: 4,
        type: 'comment',
        title: 'New comment',
        message: 'Jessica Park commented on your answer about API rate limiting',
        timestamp: '4 hours ago',
        isRead: true,
        avatar: '/professional-woman-developer.png',
        author: 'Jessica Park',
    },
    {
        id: 5,
        type: 'mention',
        title: 'You were mentioned',
        message: 'David Kim mentioned you in a discussion about code reviews',
        timestamp: '1 day ago',
        isRead: true,
        avatar: '/professional-man-developer.png',
        author: 'David Kim',
    },
];

export default function NotificationsDropdown() {
    const [notificationList, setNotificationList] = useState(notifications);
    const unreadCount = notificationList.filter((n) => !n.isRead).length;

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'answer':
                return <MessageSquare className='h-4 w-4 text-blue-600' />;
            case 'accepted':
                return <CheckCircle2 className='h-4 w-4 text-green-600' />;
            case 'follow':
                return <UserPlus className='h-4 w-4 text-purple-600' />;
            case 'comment':
                return <MessageSquare className='h-4 w-4 text-orange-600' />;
            case 'mention':
                return <MessageSquare className='h-4 w-4 text-red-600' />;
            default:
                return <Bell className='h-4 w-4 text-gray-600' />;
        }
    };

    const markAsRead = (notificationId: number) => {
        setNotificationList((prev) =>
            prev.map((notification) =>
                notification.id === notificationId ? { ...notification, isRead: true } : notification
            )
        );
    };

    const markAllAsRead = () => {
        setNotificationList((prev) => prev.map((notification) => ({ ...notification, isRead: true })));
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='ghost' size='sm' className='relative p-2'>
                    <Bell className='h-5 w-5 text-gray-600' />
                    {unreadCount > 0 && (
                        <Badge className='absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-red-600'>
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </Badge>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-80 max-h-96 overflow-y-auto'>
                <div className='flex items-center justify-between p-3 border-b'>
                    <h3 className='font-semibold text-gray-900'>Notifications</h3>
                    {unreadCount > 0 && (
                        <Button
                            variant='ghost'
                            size='sm'
                            onClick={markAllAsRead}
                            className='text-xs text-blue-600 h-auto p-1'
                        >
                            Mark all read
                        </Button>
                    )}
                </div>

                {notificationList.length === 0 ? (
                    <div className='p-6 text-center text-gray-500'>
                        <Bell className='h-8 w-8 mx-auto mb-2 text-gray-300' />
                        <p className='text-sm'>No notifications yet</p>
                    </div>
                ) : (
                    <div className='max-h-80 overflow-y-auto'>
                        {notificationList.map((notification) => (
                            <DropdownMenuItem
                                key={notification.id}
                                className='p-0 focus:bg-gray-50'
                                onClick={() => markAsRead(notification.id)}
                            >
                                <div
                                    className={`w-full p-3 flex items-start space-x-3 ${
                                        !notification.isRead ? 'bg-blue-50 border-l-2 border-l-blue-600' : ''
                                    }`}
                                >
                                    <Avatar className='h-8 w-8 flex-shrink-0'>
                                        <AvatarImage
                                            src={notification.avatar || '/placeholder.svg'}
                                            alt={notification.author}
                                        />
                                        <AvatarFallback>
                                            {notification.author
                                                .split(' ')
                                                .map((n) => n[0])
                                                .join('')}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className='flex-1 min-w-0'>
                                        <div className='flex items-center space-x-2 mb-1'>
                                            {getNotificationIcon(notification.type)}
                                            <p className='text-sm font-medium text-gray-900 truncate'>
                                                {notification.title}
                                            </p>
                                            {!notification.isRead && (
                                                <div className='w-2 h-2 bg-blue-600 rounded-full flex-shrink-0' />
                                            )}
                                        </div>
                                        <p className='text-sm text-gray-600 line-clamp-2'>{notification.message}</p>
                                        <div className='flex items-center space-x-1 mt-1'>
                                            <Clock className='h-3 w-3 text-gray-400' />
                                            <span className='text-xs text-gray-500'>{notification.timestamp}</span>
                                        </div>
                                    </div>
                                </div>
                            </DropdownMenuItem>
                        ))}
                    </div>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem className='p-3 justify-center text-blue-600 font-medium'>
                    <Settings className='h-4 w-4 mr-2' />
                    View All Notifications
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
