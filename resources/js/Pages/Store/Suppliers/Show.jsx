import { Link } from '@inertiajs/react';
import {
    ArrowLeft, Edit, Truck, User, Phone, Mail, MapPin, FileText,
    ShoppingBag, Package, CheckCircle, XCircle,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import { formatCurrency, formatDateTime } from '@/Lib/utils';

export default function Show({ supplier }) {
    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href={route('store.suppliers.index')} className="btn btn-ghost btn-sm btn-circle">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">{supplier.name}</h1>
                        <p className="text-sm text-base-content/50">Detail Supplier</p>
                    </div>
                </div>
                <Link href={route('store.suppliers.edit', supplier.id)} className="btn btn-primary btn-sm gap-2">
                    <Edit className="w-4 h-4" /> Edit
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-primary" />
                                    Informasi Supplier
                                </h3>
                                {supplier.is_active ? (
                                    <span className="badge badge-success gap-1">
                                        <CheckCircle className="w-3 h-3" /> Aktif
                                    </span>
                                ) : (
                                    <span className="badge badge-ghost gap-1">
                                        <XCircle className="w-3 h-3" /> Nonaktif
                                    </span>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {supplier.contact_person && (
                                    <div>
                                        <p className="text-sm text-base-content/60 flex items-center gap-1">
                                            <User className="w-4 h-4" /> Kontak Person
                                        </p>
                                        <p className="font-medium mt-1">{supplier.contact_person}</p>
                                    </div>
                                )}
                                {supplier.phone && (
                                    <div>
                                        <p className="text-sm text-base-content/60 flex items-center gap-1">
                                            <Phone className="w-4 h-4" /> Telepon
                                        </p>
                                        <p className="font-medium mt-1">{supplier.phone}</p>
                                    </div>
                                )}
                                {supplier.email && (
                                    <div>
                                        <p className="text-sm text-base-content/60 flex items-center gap-1">
                                            <Mail className="w-4 h-4" /> Email
                                        </p>
                                        <p className="font-medium mt-1">{supplier.email}</p>
                                    </div>
                                )}
                            </div>

                            {supplier.address && (
                                <div className="mt-4 pt-4 border-t border-base-300">
                                    <p className="text-sm text-base-content/60 flex items-center gap-1">
                                        <MapPin className="w-4 h-4" /> Alamat
                                    </p>
                                    <p className="text-sm mt-1">{supplier.address}</p>
                                </div>
                            )}

                            {supplier.description && (
                                <div className="mt-4 pt-4 border-t border-base-300">
                                    <p className="text-sm text-base-content/60 flex items-center gap-1">
                                        <FileText className="w-4 h-4" /> Catatan
                                    </p>
                                    <p className="text-sm mt-1">{supplier.description}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar - Recent Purchases */}
                <div>
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                                Pembelian Terbaru
                            </h3>

                            {supplier.purchases && supplier.purchases.length > 0 ? (
                                <div className="space-y-2 mt-4">
                                    {supplier.purchases.slice(0, 10).map((purchase) => (
                                        <Link
                                            key={purchase.id}
                                            href={route('store.purchases.show', purchase.id)}
                                            className="block p-3 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
                                        >
                                            <p className="text-xs font-mono font-medium">{purchase.invoice_number}</p>
                                            <div className="flex justify-between items-center mt-1">
                                                <span className="text-xs text-base-content/50">
                                                    {formatDateTime(purchase.created_at)}
                                                </span>
                                                <span className="text-sm font-semibold text-error">
                                                    {formatCurrency(purchase.total_price)}
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 mt-4">
                                    <Package className="w-10 h-10 text-base-content/20 mx-auto mb-2" />
                                    <p className="text-sm text-base-content/50">Belum ada pembelian</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
