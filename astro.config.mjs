// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig, fontProviders } from "astro/config"

// https://astro.build/config
export default defineConfig({
    site: "https://hadrian.cc",
    prefetch: { prefetchAll: true, defaultStrategy: "load" },
    vite: { plugins: [tailwindcss()] },
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: "Shantell Sans",
            cssVariable: "--font",
            weights: [400, 700],
            styles: ["normal"],
        },
    ],
})
