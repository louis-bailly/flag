/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        roboto: ['"Roboto Condensed"', 'sans-serif'],
      },
      colors: {
        accent: 'var(--accent)',
        'accent-dim': 'var(--accent-dim)',
        card: 'var(--card-bg)',
        sidebar: 'var(--sidebar-bg)',
        'text-main': 'var(--text-main)',
        'text-sec': 'var(--text-sec)',
        'text-mid': 'var(--text-mid)',
        'sb-text-sec': 'var(--sb-text-sec)',
        'sb-text-mid': 'var(--sb-text-mid)',
        'theme-bg': 'var(--theme-bg)',
      },
      borderColor: {
        theme: 'var(--border)',
        'theme-m': 'var(--border-m)',
        sb: 'var(--sb-border)',
      },
      borderRadius: {
        theme: 'var(--radius)',
      },
      boxShadow: {
        card: 'var(--card-shadow)',
        hov: 'var(--shadow-hov)',
        theme: 'var(--shadow)',
      },
    },
  },
  plugins: [],
}
