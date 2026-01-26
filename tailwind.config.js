/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-nunito)", "sans-serif"],
      },
      backgroundImage: {
        "auth-pattern": "var(--auth-bg)",
      },

      colors: {
        "header-title": "var(--header-title)",
        "header-subtitle": "var(--header-subtitle)",
        "auth-text": "var(--auth-foreground)",
        border: "oklch(from var(--border) l c h / <alpha-value>)",
        input: "oklch(from var(--input) l c h / <alpha-value>)",
        ring: "oklch(from var(--ring) l c h / <alpha-value>)",
        background: "oklch(from var(--background) l c h / <alpha-value>)",
        foreground: "oklch(from var(--foreground) l c h / <alpha-value>)",
        chart: {
          1: "var(--chart-1)",
          2: "var(--chart-2)",
          3: "var(--chart-3)",
          4: "var(--chart-4)",
          5: "var(--chart-5)",
          6: "var(--chart-6)",
          7: "var(--chart-7)",
          8: "var(--chart-8)",
        },
        primary: {
          DEFAULT: "oklch(from var(--primary) l c h / <alpha-value>)",
          foreground: "oklch(from var(--primary-foreground) l c h / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "oklch(from var(--secondary) l c h / <alpha-value>)",
          foreground: "oklch(from var(--secondary-foreground) l c h / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "oklch(from var(--destructive) l c h / <alpha-value>)",
          foreground: "oklch(from var(--primary-foreground) l c h / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(from var(--muted) l c h / <alpha-value>)",
          foreground: "oklch(from var(--muted-foreground) l c h / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(from var(--accent) l c h / <alpha-value>)",
          foreground: "oklch(from var(--accent-foreground) l c h / <alpha-value>)",
        },
        popover: {
          DEFAULT: "oklch(from var(--popover) l c h / <alpha-value>)",
          foreground: "oklch(from var(--popover-foreground) l c h / <alpha-value>)",
        },
        card: {
          DEFAULT: "oklch(from var(--card) l c h / <alpha-value>)",
          foreground: "oklch(from var(--card-foreground) l c h / <alpha-value>)",
        },
        sidebar: {
          DEFAULT: "oklch(from var(--sidebar) l c h / <alpha-value>)",
          foreground: "oklch(from var(--sidebar-foreground) l c h / <alpha-value>)",
          primary: "oklch(from var(--sidebar-primary) l c h / <alpha-value>)",
          "primary-foreground":
            "oklch(from var(--sidebar-primary-foreground) l c h / <alpha-value>)",
          accent: "oklch(from var(--sidebar-accent) l c h / <alpha-value>)",
          "accent-foreground": "oklch(from var(--sidebar-accent-foreground) l c h / <alpha-value>)",
          border: "oklch(from var(--sidebar-border) l c h / <alpha-value>)",
          ring: "oklch(from var(--sidebar-ring) l c h / <alpha-value>)",
        },
        completed: "oklch(from var(--completed) l c h / <alpha-value>)",
        info: "oklch(from var(--info) l c h / <alpha-value>)",
        warning: "oklch(from var(--warning) l c h / <alpha-value>)",
        "search-bg": "oklch(0.922 0 0 / 0.3)",
        "search-border": "oklch(0.922 0 0)",
        "search-text": "oklch(0.145 0 0)",
        "tab-border": "oklch(0.922 0 0)",
        "tab-text": "oklch(0.556 0 0)",
        "primary-blue": "oklch(0.546 0.245 262.881)",
        "input-bg": "oklab(0.922 0 0 / 0.3)",
        "input-border": "oklch(0.708 0 0)",
        "avatar-bg": "oklch(0.967 0.003 264.542)",
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        full: "30px",
        tab: "14px",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      backgroundImage: {
        "auth-pattern": "var(--auth-bg)",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
}
