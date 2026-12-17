/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ["class"],
	content: ["./index.html", "./src/**/*.{js,jsx}"],
	theme: {
		container: {
			center: true,
			padding: { DEFAULT: "1.25rem", md: "2rem", xl: "3rem" },
			screens: { "2xl": "1400px" },
		},
		extend: {
			fontFamily: {
				sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
				display: ['"Inter Tight"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
				mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
				crt: ["VT323", '"JetBrains Mono"', "ui-monospace", "monospace"],
				hand: ['"Architects Daughter"', "cursive"],
			},
			colors: {
				border: "hsl(var(--border))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				surface: {
					1: "hsl(var(--surface-1))",
					2: "hsl(var(--surface-2))",
				},
				signal: {
					DEFAULT: "hsl(var(--signal))",
					ink: "hsl(var(--signal-ink))",
					foreground: "hsl(var(--signal-foreground))",
				},
				muted: {
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
				},
			},
			transitionTimingFunction: {
				back: "cubic-bezier(.34,1.3,.64,1)",
			},
		},
	},
};
