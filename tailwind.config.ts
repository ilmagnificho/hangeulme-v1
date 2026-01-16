import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // K-Trendy color palette
                primary: {
                    DEFAULT: '#7C3AED',
                    50: '#F5F3FF',
                    100: '#EDE9FE',
                    200: '#DDD6FE',
                    300: '#C4B5FD',
                    400: '#A78BFA',
                    500: '#7C3AED',
                    600: '#6D28D9',
                    700: '#5B21B6',
                    800: '#4C1D95',
                    900: '#3B0764',
                },
                secondary: {
                    DEFAULT: '#F472B6',
                    50: '#FDF2F8',
                    100: '#FCE7F3',
                    200: '#FBCFE8',
                    300: '#F9A8D4',
                    400: '#F472B6',
                    500: '#EC4899',
                    600: '#DB2777',
                    700: '#BE185D',
                    800: '#9D174D',
                    900: '#831843',
                },
                accent: {
                    DEFAULT: '#22D3EE',
                    glow: '#22D3EE',
                },
                dark: {
                    bg: '#0F172A',
                    surface: '#1E293B',
                    border: 'rgba(255, 255, 255, 0.1)',
                },
            },
            fontFamily: {
                sans: ['var(--font-pretendard)', 'Pretendard', 'system-ui', 'sans-serif'],
                handwriting: ['var(--font-nanum-pen)', 'NanumBarunPen', 'cursive'],
            },
            boxShadow: {
                'glow': '0 0 20px rgba(124, 58, 237, 0.4)',
                'glow-lg': '0 0 40px rgba(124, 58, 237, 0.5)',
                'glow-pink': '0 0 20px rgba(244, 114, 182, 0.4)',
                'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.4)',
            },
            animation: {
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                'float': 'float 3s ease-in-out infinite',
                'typewriter': 'typewriter 1s steps(20) forwards',
            },
            keyframes: {
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)' },
                    '50%': { boxShadow: '0 0 40px rgba(124, 58, 237, 0.6)' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'typewriter': {
                    'from': { width: '0' },
                    'to': { width: '100%' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-primary': 'linear-gradient(135deg, #7C3AED, #F472B6)',
                'gradient-dark': 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
            },
        },
    },
    plugins: [],
};

export default config;
