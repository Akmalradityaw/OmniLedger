/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.jsx",
        "./resources/**/*.js",
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
        },
    },
    plugins: [
        require("@tailwindcss/forms"),
        require("@tailwindcss/typography"),
        require("daisyui"),
    ],
    daisyui: {
        themes: [
            {
                sistemtoko: {
                    "primary": "#F59E0B",
                    "primary-content": "#FFFFFF",
                    "secondary": "#3B82F6",
                    "secondary-content": "#FFFFFF",
                    "accent": "#10B981",
                    "accent-content": "#FFFFFF",
                    "neutral": "#1F2937",
                    "neutral-content": "#F9FAFB",
                    "base-100": "#FFFFFF",
                    "base-200": "#F9FAFB",
                    "base-300": "#F3F4F6",
                    "base-content": "#1F2937",
                    "info": "#3ABFF8",
                    "info-content": "#FFFFFF",
                    "success": "#36D399",
                    "success-content": "#FFFFFF",
                    "warning": "#FBBD23",
                    "warning-content": "#FFFFFF",
                    "error": "#F87272",
                    "error-content": "#FFFFFF",
                },
            },
        ],
        darkTheme: "dark",
        base: true,
        styled: true,
        utils: true,
        prefix: "",
        logs: false,
    },
};
