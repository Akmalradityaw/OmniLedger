import { useState, useEffect, useRef } from 'react';
import { Link, router } from '@inertiajs/react';
import { Bell, Package, Calendar, CheckCheck, Trash2, ExternalLink } from 'lucide-react';
import axios from '@/Lib/axios';

export default function NotificationDropdown() {
    const [open, setOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef(null);

    // Fetch notifications
    const fetchNotifications = async () => {
        try {
            const { data } = await axios.get(route('notifications.latest'));
            setNotifications(data.notifications);
            setUnreadCount(data.unread_count);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        }
    };

    // Initial fetch
    useEffect(() => {
        fetchNotifications();
    }, []);

    // Polling setiap 30 detik
    useEffect(() => {
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Mark as read
    const markAsRead = async (id) => {
        try {
            await axios.post(route('notifications.read', id));
            fetchNotifications();
        } catch (error) {
            console.error('Failed to mark as read:', error);
        }
    };

    // Mark all as read
    const markAllAsRead = async () => {
        try {
            await axios.post(route('notifications.markAllRead'));
            fetchNotifications();
        } catch (error) {
            console.error('Failed to mark all as read:', error);
        }
    };

    // Delete notification
    const deleteNotification = async (id, e) => {
        e.stopPropagation();
        try {
            await axios.delete(route('notifications.destroy', id));
            fetchNotifications();
        } catch (error) {
            console.error('Failed to delete notification:', error);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'stock_low':
                return <Package className="w-5 h-5 text-warning" />;
            case 'subscription_expiring':
                return <Calendar className="w-5 h-5 text-info" />;
            default:
                return <Bell className="w-5 h-5 text-base-content/40" />;
        }
    };

    const getColor = (type) => {
        switch (type) {
            case 'stock_low': return 'border-l-warning bg-warning/5';
            case 'subscription_expiring': return 'border-l-info bg-info/5';
            default: return 'border-l-base-300 bg-base-100';
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Bell Icon */}
            <button
                onClick={() => {
                    setOpen(!open);
                    if (!open) fetchNotifications();
                }}
                className="btn btn-ghost btn-sm btn-circle relative hover:bg-base-200"
            >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 ring-2 ring-base-100">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)}></div>
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-base-100 rounded-xl shadow-xl border border-base-300 z-50 overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-base-300 bg-base-200/50">
                            <h3 className="font-semibold text-sm">Notifikasi</h3>
                            {unreadCount > 0 && (
                                <button
                                    onClick={markAllAsRead}
                                    className="text-xs text-primary hover:underline flex items-center gap-1"
                                >
                                    <CheckCheck className="w-3 h-3" />
                                    Tandai semua dibaca
                                </button>
                            )}
                        </div>

                        {/* List */}
                        <div className="max-h-[400px] overflow-y-auto">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <span className="loading loading-spinner loading-md text-primary"></span>
                                </div>
                            ) : notifications.length === 0 ? (
                                <div className="text-center py-12 text-base-content/50">
                                    <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
                                    <p className="text-sm">Belum ada notifikasi</p>
                                </div>
                            ) : (
                                notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        onClick={() => {
                                            markAsRead(notification.id);
                                            if (notification.action_url) {
                                                router.visit(notification.action_url);
                                            }
                                        }}
                                        className={`flex items-start gap-3 px-4 py-3 border-l-4 cursor-pointer hover:bg-base-200 transition-colors ${getColor(notification.type)} ${!notification.read ? 'bg-base-100' : 'opacity-70'}`}
                                    >
                                        {getIcon(notification.type)}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-base-content line-clamp-2">{notification.message}</p>
                                            <p className="text-xs text-base-content/40 mt-1">{notification.created_at}</p>
                                        </div>
                                        <button
                                            onClick={(e) => deleteNotification(notification.id, e)}
                                            className="btn btn-ghost btn-xs btn-circle text-base-content/30 hover:text-error"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        <div className="border-t border-base-300 px-4 py-2 bg-base-200/50">
                            <Link
                                href={route('notifications.index')}
                                className="text-xs text-primary hover:underline flex items-center justify-center gap-1"
                                onClick={() => setOpen(false)}
                            >
                                Lihat Semua Notifikasi
                                <ExternalLink className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
