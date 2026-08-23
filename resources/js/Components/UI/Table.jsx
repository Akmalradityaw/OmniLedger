import EmptyState from './EmptyState';

export default function Table({
    columns,
    data,
    emptyMessage = 'Tidak ada data',
    emptyActionLabel,
    emptyActionUrl,
    className = '',
}) {
    return (
        <div className={`table-wrapper ${className}`}>
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((col, i) => (
                            <th key={i} className={col.className || ''}>
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length}>
                                <EmptyState
                                    message={emptyMessage}
                                    actionLabel={emptyActionLabel}
                                    actionUrl={emptyActionUrl}
                                />
                            </td>
                        </tr>
                    ) : (
                        data.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex} className={col.className || ''}>
                                        {col.render ? col.render(row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
