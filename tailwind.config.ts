import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#457eff',
                    hover: '#2a61e0',
                },
                dark: {
                    DEFAULT: '#1b2430',
                    secondary: '#474d6a',
                    muted: '#8292b4'
                },
                light: {
                    DEFAULT: '#f8f9fa',
                    white: '#ffffff',
                    border: '#eaf1f5',
                    card: '#ffffff'
                }
            },
            boxShadow: {
                'soft': '0 2px 10px rgba(0,0,0,0.03)',
                'medium': '0 4px 20px rgba(0,0,0,0.06)',
            },
            borderRadius: {
                'card': '16px',
                'btn': '30px'
            }
        },
    },
    plugins: [],
};
export default config;
