import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        severity: {
          critical: '#dc2626',
          high: '#ea580c',
          medium: '#ca8a04',
          low: '#16a34a',
        },
        gate: {
          approved: '#16a34a',
          pending: '#64748b',
          blocked: '#dc2626',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
