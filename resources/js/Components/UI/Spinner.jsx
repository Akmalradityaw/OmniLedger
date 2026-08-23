export default function Spinner({ size = 'md', className = '' }) {
    const sizeClass = size === 'sm' ? 'loading-sm' : size === 'lg' ? 'loading-lg' : '';

    return (
        <div className={`flex items-center justify-center py-12 ${className}`}>
            <span className={`loading loading-spinner ${sizeClass} text-primary`}></span>
        </div>
    );
}
