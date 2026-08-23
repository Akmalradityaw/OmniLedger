import { Package, AlertCircle } from 'lucide-react';
import { formatCurrency } from '@/Lib/utils';

export default function ProductGrid({ products = [], onProductClick, loading = false }) {
    if (loading) {
        return (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="card bg-base-100 shadow-sm border border-base-300 p-3 animate-pulse">
                        <div className="h-3 bg-base-300 rounded w-16 mb-2"></div>
                        <div className="h-4 bg-base-300 rounded w-24 mb-2"></div>
                        <div className="h-4 bg-base-300 rounded w-20"></div>
                    </div>
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="text-center py-12 text-base-content/50">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Produk tidak ditemukan</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2">
            {products.map((product) => {
                const isOutOfStock = product.stock <= 0;

                return (
                    <button
                        key={product.id}
                        onClick={() => !isOutOfStock && onProductClick?.(product)}
                        disabled={isOutOfStock}
                        className={`
                            card bg-base-100 shadow-sm border p-3 text-left
                            transition-all duration-150 relative
                            ${isOutOfStock
                                ? 'opacity-60 cursor-not-allowed border-base-200 bg-base-200/50'
                                : 'cursor-pointer hover:shadow-md hover:border-primary active:scale-95 border-base-300'
                            }
                        `}
                    >
                        {/* Product Code */}
                        <p className="text-[10px] text-base-content/40 font-mono truncate mb-1">
                            {product.product_code}
                        </p>

                        {/* Product Name */}
                        <p className="font-medium text-sm truncate mb-2">
                            {product.name}
                        </p>

                        {/* Price */}
                        <p className={`text-sm font-bold mb-1 ${isOutOfStock ? 'text-base-content/30' : 'text-primary'}`}>
                            {formatCurrency(product.selling_price)}
                        </p>

                        {/* Stock Status */}
                        {isOutOfStock ? (
                            <div className="flex items-center gap-1 text-error">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span className="text-xs font-medium">Stok Habis</span>
                            </div>
                        ) : (
                            <div className="flex items-center justify-between">
                                <p className="text-xs text-base-content/50">
                                    Stok:{' '}
                                    <span className={product.stock <= (product.min_stock || 5) ? 'text-warning font-semibold' : ''}>
                                        {product.stock}
                                    </span>
                                </p>
                                {product.unit && (
                                    <span className="text-[10px] badge badge-ghost">
                                        {product.unit.abbreviation}
                                    </span>
                                )}
                            </div>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
