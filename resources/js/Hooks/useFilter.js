import { router } from '@inertiajs/react';
import { useRef, useCallback } from 'react';

export default function useFilter({ routeName, defaultValues = {} }) {
    const debounceTimeout = useRef(null);

    const updateFilters = (data, setData, updates, options = {}) => {
        Object.keys(updates).forEach((key) => {
            if (updates[key] !== undefined) {
                setData(key, updates[key]);
            }
        });

        const currentData = { ...data, ...updates, ...options };

        const cleanData = Object.fromEntries(
            Object.entries(currentData).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
        );

        router.get(route(routeName), cleanData, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const resetFilters = (data, setData) => {
        Object.keys(defaultValues).forEach((key) => {
            setData(key, defaultValues[key]);
        });

        router.get(route(routeName), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleSort = (data, setData, column) => {
        const dir = data.sort_by === column && data.sort_dir === 'asc' ? 'desc' : 'asc';
        updateFilters(data, setData, { sort_by: column, sort_dir: dir, page: 1 });
    };

    const handleSearch = useCallback((data, setData, searchValue) => {
        setData('search', searchValue);

        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }

        debounceTimeout.current = setTimeout(() => {
            const currentData = { ...data, search: searchValue, page: 1 };
            const cleanData = Object.fromEntries(
                Object.entries(currentData).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
            );
            router.get(route(routeName), cleanData, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, 300);
    }, [routeName]);

    const handleFilter = (data, setData, key, value) => {
        updateFilters(data, setData, { [key]: value, page: 1 });
    };

    return {
        updateFilters,
        resetFilters,
        handleSort,
        handleSearch,
        handleFilter,
    };
}
