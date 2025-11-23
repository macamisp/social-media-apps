/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors';
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ...colors,
                primary: '#2563EB',
                secondary: '#10B981',
                dark: '#111827',
                light: '#F9FAFB',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
