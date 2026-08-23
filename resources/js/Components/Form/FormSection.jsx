export default function FormSection({ title, description, children }) {
    return (
        <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
            <div className="card-body">
                {title && (
                    <div className="border-b border-base-300 pb-4 mb-4">
                        <h3 className="text-lg font-bold">{title}</h3>
                        {description && <p className="text-sm text-base-content/60 mt-1">{description}</p>}
                    </div>
                )}
                {children}
            </div>
        </div>
    );
}
