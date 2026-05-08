/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Background colors
        bg: "#0B0D10",
        "bg-secondary": "#111318",
        card: "#151922",
        "card-elevated": "#1A1F2B",
        // Text colors
        "text-primary": "#F5F7FA",
        "text-secondary": "#A1A8B3",
        "text-muted": "#6B7280",
        // Border colors
        border: "rgba(255,255,255,0.08)",
        "border-hover": "rgba(255,255,255,0.14)",
        // Accent colors
        "soft-blue": "#4F7CFF",
        "muted-indigo": "#5B6CFF",
        "elegant-gold": "#C6A86A",
        // Button colors
        "btn-primary": "#F5F7FA",
        "btn-primary-text": "#0B0D10",
        "btn-secondary": "#1A1F2B",
        "btn-secondary-hover": "#232938"
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"]
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "stagger-1": "fadeUp 0.6s ease-out 0.1s forwards",
        "stagger-2": "fadeUp 0.6s ease-out 0.2s forwards",
        "stagger-3": "fadeUp 0.6s ease-out 0.3s forwards",
        "glow": "glow 2s ease-in-out infinite alternate",
        "float": "float 3s ease-in-out infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        glow: {
          "0%": { boxShadow: "0 4px 20px rgba(0,0,0,0.25)" },
          "100%": { boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    }
  },
  plugins: []
};
