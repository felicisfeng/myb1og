import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#fbfaf7",
          muted: "#f3f0ea",
          ink: "#1f211d",
          soft: "#6d7068",
          line: "#dfdbd2",
        },
        night: {
          DEFAULT: "#11120f",
          muted: "#191a16",
          ink: "#ebe6dc",
          soft: "#aaa396",
          line: "#302e28",
        },
        moss: "#6f7b63",
        clay: "#a37d66",
        signal: {
          DEFAULT: "#245da8",
          soft: "#72a7ea",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "\"Noto Sans SC\"",
          "\"Source Han Sans SC\"",
          "\"PingFang SC\"",
          "\"Hiragino Sans GB\"",
          "\"Microsoft YaHei\"",
          "sans-serif",
        ],
        serif: [
          "\"Noto Serif SC\"",
          "\"Source Han Serif SC\"",
          "ui-serif",
          "Georgia",
          "serif",
        ],
      },
      maxWidth: {
        measure: "42rem",
      },
      transitionTimingFunction: {
        quiet: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      typography: {
        paper: {
          css: {
            "--tw-prose-body": "#6d7068",
            "--tw-prose-headings": "#1f211d",
            "--tw-prose-lead": "#6d7068",
            "--tw-prose-links": "#1f211d",
            "--tw-prose-bold": "#1f211d",
            "--tw-prose-counters": "#6d7068",
            "--tw-prose-bullets": "#6d7068",
            "--tw-prose-hr": "#dfdbd2",
            "--tw-prose-quotes": "#1f211d",
            "--tw-prose-quote-borders": "#dfdbd2",
            "--tw-prose-captions": "#6d7068",
            "--tw-prose-code": "#1f211d",
            "--tw-prose-pre-code": "#1f211d",
            "--tw-prose-pre-bg": "#f3f0ea",
            "--tw-prose-th-borders": "#dfdbd2",
            "--tw-prose-td-borders": "#dfdbd2",
            "--tw-prose-invert-body": "#aaa396",
            "--tw-prose-invert-headings": "#ebe6dc",
            "--tw-prose-invert-lead": "#aaa396",
            "--tw-prose-invert-links": "#ebe6dc",
            "--tw-prose-invert-bold": "#ebe6dc",
            "--tw-prose-invert-counters": "#aaa396",
            "--tw-prose-invert-bullets": "#aaa396",
            "--tw-prose-invert-hr": "#302e28",
            "--tw-prose-invert-quotes": "#ebe6dc",
            "--tw-prose-invert-quote-borders": "#302e28",
            "--tw-prose-invert-captions": "#aaa396",
            "--tw-prose-invert-code": "#ebe6dc",
            "--tw-prose-invert-pre-code": "#ebe6dc",
            "--tw-prose-invert-pre-bg": "#191a16",
            "--tw-prose-invert-th-borders": "#302e28",
            "--tw-prose-invert-td-borders": "#302e28",
            fontSize: "1.0625rem",
            lineHeight: "2",
            letterSpacing: "0",
            h1: {
              fontWeight: "400",
              fontSize: "2.75rem",
              lineHeight: "1.2",
              marginBottom: "2rem",
            },
            h2: {
              fontWeight: "400",
              fontSize: "1.6rem",
              lineHeight: "1.45",
              marginTop: "3.5rem",
              marginBottom: "1rem",
            },
            p: {
              marginTop: "1.4rem",
              marginBottom: "1.4rem",
            },
            a: {
              textDecorationThickness: "1px",
              textUnderlineOffset: "0.25em",
            },
            blockquote: {
              fontStyle: "normal",
              fontWeight: "400",
            },
            img: {
              border: "1px solid #dfdbd2",
              marginTop: "2.5rem",
              marginBottom: "2.5rem",
            },
            pre: {
              borderRadius: "0",
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
