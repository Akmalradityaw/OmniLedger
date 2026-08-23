import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, size = 'md' }) {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (open) document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [open, onClose]);

    if (!open) return null;

    const sizeClass = size === 'lg' ? 'max-w-2xl' : size === 'xl' ? 'max-w-4xl' : size === 'sm' ? 'max-w-sm' : 'max-w-md';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={onClose}></div>
            <div className={`relative bg-base-100 rounded-box shadow-xl ${sizeClass} w-full mx-4 max-h-[90vh] overflow-y-auto`}>
                {title && (
                    <div className="flex items-center justify-between p-4 border-b border-base-300">
                        <h3 className="text-lg font-bold text-base-content">{title}</h3>
                        <button onClick={onClose} className="btn btn-ghost btn-sm btn-circle">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
}
