/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				'baby-blue': {
					'50': '#f0f9ff',
					'100': '#e0f2fe',
					'200': '#bae6fd',
					'300': '#7dd3fc',
				},
				'light-pink': {
					'50': '#fdf2f8',
					'100': '#fce7f3',
					'200': '#fbcfe8',
				},
				'light-yellow': {
					'50': '#fefce8',
					'100': '#fef9c3',
					'200': '#fef08a',
				},
				'mint-green': {
					'50': '#f0fdfa',
					'100': '#ccfbf1',
					'200': '#99f6e4',
				},
				lavender: {
					'50': '#faf5ff',
					'100': '#f3e8ff',
					'200': '#e9d5ff',
				},
				'brand-blue': '#38bdf8',
				'brand-pink': '#f472b6',
				'brand-yellow': '#facc15',
				'brand-green': '#34d399',
				'brand-lavender': '#a78bfa',
				'brand-text': '#52525b',
				'brand-heading': '#1f2937',
			},
			fontFamily: {
				sans: ['"Quicksand"', 'sans-serif'],
				display: ['"Fredoka One"', 'cursive'],
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				'bounce-slow': {
					'0%, 100%': {
						transform: 'translateY(-5%)',
						animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
					},
					'50%': {
						transform: 'translateY(0)',
						animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
					},
				},
				'float-sm': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'bounce-slow': 'bounce-slow 3s infinite',
				'float-sm': 'float-sm 6s ease-in-out infinite',
			},
			boxShadow: {
				'pastel-blue': '0 10px 15px -3px rgba(186, 230, 253, 0.4), 0 4px 6px -2px rgba(186, 230, 253, 0.2)',
				'pastel-pink': '0 10px 15px -3px rgba(251, 207, 232, 0.4), 0 4px 6px -2px rgba(251, 207, 232, 0.2)',
				'pastel-yellow': '0 10px 15px -3px rgba(254, 240, 138, 0.4), 0 4px 6px -2px rgba(254, 240, 138, 0.2)',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
};