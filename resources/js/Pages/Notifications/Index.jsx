import { Link, router } from '@inertiajs/react';
import {
    Package, Calendar, Bell, CheckCheck, Trash2, ArrowLeft,
    CheckCircle, Clock,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import AdminLayout from '@/Components/Layout/AdminLayout';
import Pagination from '@/Components/UI/Pagination';

export default function Index({ notifications, unreadCount }) {
    const user = usePage().props.auth.user;
    const Layout = user?.is_super_admin ? AdminLayout : AppLayout;

    const markAllAsRead = () => {
        router.post(route('notifications.markAllRead'));
    };

    const markAsRead = (id) => {
        router.post(route('notifications.read', id));
    };

    const deleteNotification = (id) => {
        router.delete(route('notifications.destroy', id));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'stock_low': return <Package className="w-5 h-5 text-warning" />;
            case 'subscription_expiring': return <Calendar className="w-5 h-5 text-info" />;
            default: return <Bell className="w-5 h-5 text-base-content/40" />;
        }
    };

    return (
        <Layout>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <Bell className="w-6 h-6 text-primary" />
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">Notifikasi</h1>
                        <p className="text-sm text-base-content/60">
                            {unreadCount} belum dibaca dari {notifications.total} total
                        </p>
                    </div>
                </div>
                {unreadCount > 0 && (
                    <button onClick={markAllAsRead} className="btn btn-outline btn-sm gap-2">
                        <CheckCheck className="w-4 h-4" /> Tandai Semua Dibaca
                    </button>
                )}
            </div>

            <div className="space-y-2">
                {notifications.data.length === 0 ? (
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body text-center py-12">
                            <Bell className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                            <p className="text-base-content/50 font-medium">Belum ada notifikasi</p>
                            <p className="text-sm text-base-content/30 mt-1">Notifikasi akan muncul di sini</p>
                        </div>
                    </div>
                ) : (
                    notifications.data.map((notification) => {
                        const data = notification.data;
                        const isRead = !!notification.read_at;

                        return (
                            <div
                                key={notification.id}
                                className={`card bg-base-100 shadow-sm border transition-all hover:shadow-md ${!isRead ? 'border-primary/30 bg-primary/5' : 'border-base-300'
                                    }`}
                            >
                                <div className="card-body p-4">
                                    <div className="flex items-start gap-3">
                                        {getIcon(data.type)}
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm ${!isRead ? 'font-semibold text-base-content' : 'text-base-content/70'}`}>
                                                {data.message}
                                            </p>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className="text-xs text-base-content/40 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {notification.created_at}
                                                </span>
                                                {!isRead && (
                                                    <span className="badge badge-primary badge-xs">Baru</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {!isRead && (
                                                <button
                                                    onClick={() => markAsRead(notification.id)}
                                                    className="btn btn-ghost btn-xs btn-circle"
                                                    title="Tandai dibaca"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => deleteNotification(notification.id)}
                                                className="btn btn-ghost btn-xs btn-circle text-error"
                                                title="Hapus"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            <div className="mt-4">
                <Pagination links={notifications.links} meta={notifications} />
            </div>
        </Layout>
    );
}
