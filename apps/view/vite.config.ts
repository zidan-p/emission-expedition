import { defineConfig, loadEnv } from 'vite'
import tailwindcss from "@tailwindcss/vite"
import react from '@vitejs/plugin-react-swc'
import * as path from 'node:path';
import svgr from "vite-plugin-svgr";





// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {

  const env = loadEnv(mode, process.cwd(), '');
  console.log("---------- building in mode " + mode + " -------------");
  return {
    plugins: [react(), tailwindcss(), svgr()],
    server: {
      port: env.PORT ? Number(env.PORT) : 5173
    },
    resolve: {
      alias: {
        "@" : path.resolve(__dirname, './src/'),
      }
    }
  }
})
