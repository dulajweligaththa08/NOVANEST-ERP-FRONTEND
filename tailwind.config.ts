import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Screenshot palette ──────────────────────────────────────
        // Page / layout
        'app-bg':        '#EEF2FF',   // soft blue-white page background
        'sidebar-bg':    '#FFFFFF',
        'topbar-bg':     '#FFFFFF',
        'card-bg':       '#FFFFFF',

        // Module accent colors (match screenshot icons + card tints)
        'crm':           '#4F8EF7',   // blue  – CRM & Customer
        'crm-tint':      '#EEF4FF',
        'property':      '#7C5CFC',   // purple – Property & Project
        'property-tint': '#F3EFFF',
        'sales':         '#F97316',   // orange – Sales & Booking
        'sales-tint':    '#FFF7ED',
        'finance':       '#14B8A6',   // teal  – Finance & Accounting
        'finance-tint':  '#F0FDFA',
        'hr':            '#22C55E',   // green – HR & Employee
        'hr-tint':       '#F0FDF4',
        'documents':     '#0EA5E9',   // sky   – Document Management
        'documents-tint':'#F0F9FF',
        'reports':       '#10B981',   // emerald – Reports & Analytics
        'reports-tint':  '#ECFDF5',
        'admin':         '#2563EB',   // blue   – Admin & Settings
        'admin-tint':    '#EFF6FF',

        // Status colors
        'status-available':  '#22C55E',
        'status-reserved':   '#F59E0B',
        'status-booked':     '#3B82F6',
        'status-sold':       '#8B5CF6',
        'status-held':       '#EF4444',
        'status-pending':    '#EAB308',
        'status-confirmed':  '#10B981',
        'status-cancelled':  '#EF4444',
        'status-overdue':    '#EF4444',
        'status-paid':       '#22C55E',

        // Neutral scale (slate)
        border:   'hsl(var(--border))',
        input:    'hsl(var(--input))',
        ring:     'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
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
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 12px 0 rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.04)',
      },
    },
  },
  plugins: [],
}

export default config
