import { Search, X } from 'lucide-react';

export default function SearchInput({ value, onChange, onSearch, onClear, placeholder = 'Cari...', className = '' }) {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            onSearch?.();
        }
    };

    return (
        <div className={`relative ${className}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
            <input
                type="text"
                placeholder={placeholder}
                className="input input-bordered input-sm w-full pl-10 text-base-content"
                value={value}
                onChange={onChange}
                onKeyDown={handleKeyDown}
            />
            {value && (
                <button
                    onClick={() => {
                        onChange?.({ target: { value: '' } });
                        onClear?.();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                    <X className="w-4 h-4 text-base-content/40 hover:text-error" />
                </button>
            )}
        </div>
    );
}
