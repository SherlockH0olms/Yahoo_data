/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./pages/**/*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'yahoo-purple': '#400090',
        'yahoo-light': '#7b1fa2',
        'yahoo-dark': '#1a1a2e',
        'cyber-green': '#00ff41',
        'cyber-red': '#ff0040',
        'cyber-blue': '#00d4ff',
        'terminal-bg': '#0d1117',
        'card-bg': 'rgba(26, 26, 46, 0.8)',
        'glass': 'rgba(255, 255, 255, 0.05)'
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'typing': 'typing 3.5s steps(40, end)',
        'blink': 'blink 1s step-end infinite',
        'matrix': 'matrix 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan': 'scan 2s linear infinite'
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(64, 0, 144, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(64, 0, 144, 0.8)' }
        },
        'typing': {
          'from': { width: '0' },
          'to': { width: '100%' }
        },
        'blink': {
          '50%': { opacity: '0' }
        },
        'matrix': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        'glow': {
          'from': { textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41' },
          'to': { textShadow: '0 0 20px #00ff41, 0 0 30px #00ff41, 0 0 40px #00ff41' }
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        }
      },
      backdropBlur: {
        'xs': '2px'
      },
      boxShadow: {
        'cyber': '0 0 30px rgba(0, 255, 65, 0.3)',
        'purple': '0 0 30px rgba(64, 0, 144, 0.5)',
        'red': '0 0 30px rgba(255, 0, 64, 0.3)'
      }
    }
  },
  plugins: []
}
