import axios from 'axios';

const instance = axios.create({
    baseURL: '/',
    headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
    withCredentials: true,
});

// Interceptor: handle 419 (CSRF expired)
instance.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 419) {
            // CSRF token expired, reload page
            window.location.reload();
        }
        return Promise.reject(error);
    }
);

export default instance;
