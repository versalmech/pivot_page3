/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dialed-Down Obsidian Canvas & Titanium Panel Base
        canvas: '#0D121D',
        panel: '#131A29',
        panelHover: '#1A2337',
        borderSubtle: '#1E293B',

        // High-Legibility Platinum Typography Spectrum
        textMain: '#F8FAFC',   // High-contrast platinum white
        textSub: '#CBD5E1',    // Slate-300 for crisp, glare-free readability
        textMuted: '#64748B',  // Muted technical specs

        // Ice Sky Cyan (Institutional Accent)
        emeraldAccent: '#38BDF8',                     
        emeraldMuted: 'rgba(56, 189, 248, 0.08)',     
        emeraldBorder: 'rgba(56, 189, 248, 0.22)',    
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
