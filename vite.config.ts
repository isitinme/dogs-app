import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

const getNumberFromEnv = (name: string, defaultValue: number) => {
    const value = Number(process.env[name])

    return Number.isFinite(value) ? value : defaultValue
}

// https://vite.dev/config/
export default defineConfig({
    define: {
        __MAIN_DOG_AMOUNT__: getNumberFromEnv('MAIN_DOG_AMOUNT', 1),
        __THUMBS_DOG_AMOUNT__: getNumberFromEnv('THUMBS_DOG_AMOUNT', 10),
        __FAVORITES_SIZE__: getNumberFromEnv('FAVORITES_SIZE', 5),
    },
    plugins: [
        tailwindcss(),
        react(),
        babel({ presets: [reactCompilerPreset()] }),
    ],
    server: {
        port: 3000,
        open: true,
    },
})
