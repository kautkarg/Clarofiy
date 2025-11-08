
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      fontFamily: {
        body: ['var(--font-inter)', 'sans-serif'],
        headline: ['var(--font-poppins)', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        indigo: {
          '500': '#4F46E5',
        },
        violet: {
          '500': '#8B5CF6',
        },
        cyan: {
          '400': '#22D3EE',
        },
        teal: {
            '400': '#14B8A6'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'heartbeat-in': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.9)',
            filter: 'blur(12px)',
          },
          '60%': {
            opacity: '0.9',
            filter: 'blur(0px)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        'hero-zoom': {
          '0%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'heartbeat-in': 'heartbeat-in 3s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'hero-zoom': 'hero-zoom 1.5s ease-out forwards'
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    function ({ addUtilities }: { addUtilities: any }) {
      const newUtilities: { [key: string]: any } = {};
      const delays = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1400];
      delays.forEach(delay => {
        newUtilities[`.animation-delay-\\[${delay}ms\\]`] = {
          'animation-delay': `${delay}ms`
        };
      });
      addUtilities(newUtilities, ['responsive', 'hover']);
    }
  ],
} satisfies Config;
