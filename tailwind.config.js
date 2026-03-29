/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				ink: {
					DEFAULT: "#1a1a1a", // text-ink
					soft: "#4a4a4a", // text-ink-soft
					muted: "#9a9a9a", // text-ink-muted
				},
				cream: {
					DEFAULT: "#f7f4ef", // bg-cream
					dark: "#ede9e2", // bg-cream-dark
				},
				accent: {
					DEFAULT: "#c8452d", // bg-accent / text-accent
					light: "#f0e8e6", // bg-accent-light
					dark: "#a33521", // hover:bg-accent-dark
				},
				success: {
					DEFAULT: "#2d7a4f", // text-success
					light: "#e6f4ec", // bg-success-light
					border: "#b2d8be", // border-success-border
				},
				surface: "#d8d3cb", // border-surface
			},

			// 3. Map your Google Fonts
			fontFamily: {
				sans: ['"DM Sans"', "sans-serif"], // font-sans
				serif: ['"DM Serif Display"', "serif"], // font-serif
			},

			// 4. Map your custom Box Shadows
			boxShadow: {
				sm: "0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)", // shadow-sm
				md: "0 4px 16px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.06)", // shadow-md
				lg: "0 12px 40px rgba(0, 0, 0, 0.14), 0 4px 12px rgba(0, 0, 0, 0.08)", // shadow-lg
			},
			animation: {
				"fade-in-up": "fadeInUp 0.4s ease both",
				"spin-slow": "spin 1.2s linear infinite",
			},
			keyframes: {
				fadeInUp: {
					"0%": { opacity: "0", transform: "translateY(12px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
			},
		},
	},
	plugins: [],
};
