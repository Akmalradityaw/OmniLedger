import { useState, useRef } from 'react';
import { Camera, X } from 'lucide-react';

export default function ImageUpload({ label, onChange, onRemove, previewUrl, error, accept = 'image/*', className = '' }) {
    const [preview, setPreview] = useState(previewUrl);
    const inputRef = useRef(null);

    const handleChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setPreview(e.target.result);
            reader.readAsDataURL(file);
            onChange?.(file);
        }
    };

    const handleRemove = () => {
        setPreview(null);
        onChange?.(null);
        onRemove?.();
        if (inputRef.current) inputRef.current.value = '';
    };

    return (
        <div className={`form-control w-full ${className}`}>
            {label && (
                <label className="label py-1">
                    <span className="label-text font-medium">{label}</span>
                </label>
            )}
            <div className="flex items-center gap-4">
                {preview ? (
                    <div className="relative">
                        <img src={preview} alt="Preview" className="w-24 h-24 object-cover rounded-lg border" />
                        <button
                            type="button"
                            onClick={handleRemove}
                            className="btn btn-error btn-xs btn-circle absolute -top-2 -right-2"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                ) : (
                    <div className="w-24 h-24 bg-base-200 rounded-lg flex items-center justify-center border border-dashed border-base-300">
                        <Camera className="w-8 h-8 text-base-content/30" />
                    </div>
                )}
                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    onChange={handleChange}
                    className="file-input file-input-bordered file-input-sm"
                />
            </div>
            {error && (
                <label className="label py-1">
                    <span className="label-text-alt text-error">{error}</span>
                </label>
            )}
        </div>
    );
}
