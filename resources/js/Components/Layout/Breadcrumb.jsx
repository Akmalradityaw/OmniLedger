import { Link } from '@inertiajs/react';

export default function Breadcrumb({ items = [] }) {
    if (items.length === 0) return null;

    return (
        <div className="text-sm breadcrumbs mb-4">
            <ul>
                <li>
                    <Link href={route('store.dashboard')}>
                        <span>🏠</span> Home
                    </Link>
                </li>
                {items.map((item, index) => (
                    <li key={index}>
                        {item.route ? (
                            <Link href={route(item.route)}>{item.label}</Link>
                        ) : (
                            <span className={index === items.length - 1 ? 'font-medium text-base-content' : ''}>
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
