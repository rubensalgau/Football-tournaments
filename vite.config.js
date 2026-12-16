import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  // Relative paths, so the app also works at <user>.github.io/<repo>/
  base: "",
  plugins: [
    // Only the Composition API: a component written with the Options API will not update
    vue({ features: { optionsAPI: false } }),
    tailwindcss(),
  ],
})
