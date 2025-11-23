/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dhl: {
                    red: '#D40511',
                    yellow: '#FFCC00',
                    black: '#000000',
                },
                primary: '#D40511', // DHL Red as primary
                secondary: '#FFCC00', // DHL Yellow as secondary
                background: '#F3F4F6', // Light Grey
                surface: '#FFFFFF', // White
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                brand: ['"Delivery"', 'Inter', 'sans-serif'], // Hypothetical brand font
            },
            boxShadow: {
                'card': '0 2px 4px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)',
            }
        },
    },
    plugins: [],
}
