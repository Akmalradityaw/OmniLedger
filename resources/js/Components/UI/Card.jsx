export default function Card({ children, className = '', padding = true }) {
    return (
        <div className={`bg-base-100 border border-base-300 rounded-lg shadow-sm ${padding ? 'card-body' : ''} ${className}`}>
            {children}
        </div>
    );
}
