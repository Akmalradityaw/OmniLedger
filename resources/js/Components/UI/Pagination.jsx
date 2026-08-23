import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ links, meta }) {
    // Sembunyikan pagination jika data tidak ada atau total data kurang dari/sama dengan per_page
    if (!meta || meta.total <= meta.per_page) return null;

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            {/* Metadata Text */}
            <p className="text-sm text-base-content/50">
                Menampilkan <span className="font-medium text-base-content">{meta.from}</span> -{' '}
                <span className="font-medium text-base-content">{meta.to}</span> dari{' '}
                <span className="font-medium text-base-content">{meta.total}</span> data
            </p>

            {/* Pagination Buttons */}
            <div className="flex items-center gap-1">
                {links?.map((link, i) => {
                    const isPrev = link.label.includes('Previous') || link.label.includes('Sebelumnya');
                    const isNext = link.label.includes('Next') || link.label.includes('Berikutnya');

                    // 1. Render Elipsis / Separator
                    if (link.label === '...') {
                        return (
                            <span key={i} className="btn btn-sm btn-ghost btn-disabled opacity-50 select-none">
                                ...
                            </span>
                        );
                    }

                    // 2. Render Icon untuk Navigasi (Prev/Next)
                    const renderContent = () => {
                        if (isPrev) return <ChevronLeft className="w-4 h-4" />;
                        if (isNext) return <ChevronRight className="w-4 h-4" />;
                        return link.label;
                    };

                    // 3. Kondisi ketika URL bernilai null (Disabled State)
                    if (!link.url) {
                        // Hanya tampilkan tombol navigasi yang disabled, angka tidak perlu
                        if (isPrev || isNext) {
                            return (
                                <button
                                    key={i}
                                    className="btn btn-sm btn-ghost btn-disabled opacity-30"
                                    disabled
                                >
                                    {renderContent()}
                                </button>
                            );
                        }
                        return null;
                    }

                    // 4. Render Link Aktif / Navigasi Normal
                    return (
                        <Link
                            key={i}
                            href={link.url}
                            className={`btn btn-sm ${isPrev || isNext
                                ? 'btn-ghost'
                                : link.active
                                    ? 'btn-primary shadow-sm shadow-primary/20'
                                    : 'btn-ghost hover:bg-base-200'
                                } ${!isPrev && !isNext ? 'min-w-[2.5rem]' : ''}`}
                            preserveScroll
                        >
                            {renderContent()}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
