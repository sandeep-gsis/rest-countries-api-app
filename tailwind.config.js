/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                primary: ['Nunito Sans', 'sans-serif'],
            },
            colors: {
                'blue-6': 'hsl(209, 23%, 22%)',
                'blue-9': 'hsl(207, 26%, 17%)',
                'blue-8': 'hsl(200, 15%, 8%)',
                'grey-6': 'hsl(0, 0%, 52%)',
                'grey-1': 'hsl(0, 0%, 98%)',
            },
            screens: {
                priority: '0px',
            },
        },
    },
    plugins: [],
}
