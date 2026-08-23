export default function PageHeader({ title, subtitle, action, children }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
                <h1 className="text-xl font-bold text-base-content">{title}</h1>
                {subtitle && (
                    <p className="text-sm text-base-content/50 mt-1">{subtitle}</p>
                )}
            </div>
            <div className="flex items-center gap-2">
                {children}
                {action}
            </div>
        </div>
    );
}
