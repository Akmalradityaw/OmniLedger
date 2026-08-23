import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

export default function FlashMessages() {
    const { flash } = usePage().props;

    useEffect(() => {
        if (flash?.success) {
            toastSuccess(flash.success);
        }
        if (flash?.error) {
            toastError(flash.error);
        }
        if (flash?.warning) {
            toastWarning(flash.warning);
        }
        if (flash?.info) {
            toastInfo(flash.info);
        }
    }, [flash]);

    return null;
}

// Simple toast functions (bisa diganti SweetAlert2 nanti)
function showToast(message, type = 'info') {
    const alertClass = {
        success: 'alert-success',
        error: 'alert-error',
        warning: 'alert-warning',
        info: 'alert-info',
    };

    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️',
    };

    const toast = document.createElement('div');
    toast.className = 'toast toast-top toast-end z-[9999]';
    toast.innerHTML = `
        <div class="alert ${alertClass[type]} shadow-lg">
            <span>${icons[type]}</span>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

export const toastSuccess = (msg) => showToast(msg, 'success');
export const toastError = (msg) => showToast(msg, 'error');
export const toastWarning = (msg) => showToast(msg, 'warning');
export const toastInfo = (msg) => showToast(msg, 'info');
