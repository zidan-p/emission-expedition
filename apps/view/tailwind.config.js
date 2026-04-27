/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        
        // "primary": "#334155",      // slate-700
        // "primary-light": "#475569",// slate-600
        // "primary-dark": "#1e293b", //slate-800

        "primary": "#2563eb",         // blue-700
        "primary-light": "#3b82f6",   // blue-600
        "primary-lighter": "#3b82f6", // blue-500
        "primary-lightest": "#60a5fa",// blue-400
        "primary-dark": "#1d4ed8",    //blue-800
        "primary-darker": "#1e40af",  //blue-900
        "primary-darkest": "#172554", //blue-950

        "secondary": "#f1f5f9", 
        "secondary-light": "#f8fafc",
        "secondary-dark": "#e2e8f0",

        "tetriatry": "#6B7280",
        "tetriatry-light": "#9CA3AF",
        "tetriatry-dark": "#4B5563",

        "success": "#16a34a",
        "success-dark" : "#12552D",
        "warning" : "#FFA50D",
        "warning-light" : "#FACC15",
        "warning-lighter" : "#FDE68A",
        "danger"  : "#DC2525",
        "danger-light": "#FFB4B4",
      }
    },
  },
  plugins: [],
}

