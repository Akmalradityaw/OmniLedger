/**
 * Payment methods.
 */
export const PAYMENT_METHODS = [
    { value: 'cash', label: 'Tunai', icon: 'Banknote' },
    { value: 'transfer', label: 'Transfer', icon: 'ArrowLeftRight' },
    { value: 'qris', label: 'QRIS', icon: 'QrCode' },
    { value: 'credit', label: 'Kredit', icon: 'CreditCard' },
];

/**
 * Store statuses.
 */
export const STORE_STATUSES = {
    active: { label: 'Aktif', color: 'badge-success' },
    suspended: { label: 'Ditangguhkan', color: 'badge-warning' },
    expired: { label: 'Kadaluarsa', color: 'badge-error' },
};

/**
 * Subscription plans.
 */
export const SUBSCRIPTION_PLANS = {
    basic: { label: 'Basic', color: 'badge-neutral' },
    premium: { label: 'Premium', color: 'badge-primary' },
    enterprise: { label: 'Enterprise', color: 'badge-secondary' },
};

/**
 * Pagination options.
 */
export const PER_PAGE_OPTIONS = [10, 20, 50, 100];

/**
 * Paper sizes for receipt.
 */
export const PAPER_SIZES = [
    { value: '58mm', label: '58mm (Standar)' },
    { value: '80mm', label: '80mm (Lebar)' },
];
