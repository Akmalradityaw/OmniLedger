export default function ColorPicker({ label, value, onChange, className = '' }) {
    return (
        <div className={`form-control ${className}`}>
            {label && (
                <label className="label py-1">
                    <span className="label-text font-medium">{label}</span>
                </label>
            )}
            <div className="flex items-center gap-3">
                <input
                    type="color"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-12 h-12 rounded cursor-pointer border-0"
                />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="input input-bordered input-sm w-28 font-mono text-base-content"
                />
            </div>
        </div>
    );
}
