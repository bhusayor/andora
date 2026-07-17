import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    // 12-column grid + breakpoints per the brief.
    screens: {
      // <768 = mobile (default), tablet 768–1023, desktop 1024+
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem",
        lg: "2.5rem",
      },
      screens: {
        lg: "1120px",
        xl: "1200px",
      },
    },
    extend: {
      colors: {
        // Blue system (class names kept stable; hues swapped green -> blue).
        // navy = deep ink blue (primary dark)
        navy: {
          DEFAULT: "#0A1E3F",
          90: "#102A56",
          70: "#3A5480",
        },
        // cream = soft blue tints (calm section backgrounds)
        cream: {
          DEFAULT: "#EAF1FC",
          deep: "#D8E5F6",
        },
        // amber = azure accent (CTAs, keyword highlights)
        amber: {
          DEFAULT: "#1F62E8",
          bright: "#3B82F6",
          soft: "#DCE8FF",
        },
        soft: "#F5F9FF", // near-white blue
        warmgray: "#5B6A85", // blue-tinted gray
        success: "#1CA7C4", // cyan (positive, still blue family)

        // Orange — primary CTA color (complementary accent)
        orange: {
          DEFAULT: "#F97316",
          dark: "#EA6A0C",
        },

        // Convenience aliases used by the redesigned pages
        ink: "#0A1E3F",
        azure: "#1F62E8",
        sky: "#EAF1FC",
        ice: "#F5F9FF",
      },
      fontFamily: {
        // Wired to next/font CSS variables in layout.tsx
        display: ["var(--font-merri)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        // "mono" retained as a label utility, now rendered in Inter for a
        // cleaner, uniform type system (Merriweather + Inter only).
        mono: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      spacing: {
        // 8px base scale helpers
        "section": "clamp(60px, 8vw, 100px)",
      },
      borderRadius: {
        xl2: "20px",
      },
      boxShadow: {
        card: "0 2px 10px rgba(10,30,63,0.06)",
        cardHover: "0 24px 50px rgba(10,30,63,0.16)",
        float: "0 14px 40px rgba(10,30,63,0.14)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      maxWidth: {
        prose: "62ch",
      },
    },
  },
  plugins: [],
};

export default config;
