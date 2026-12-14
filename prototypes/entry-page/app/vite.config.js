import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// The build is one self-contained dist/index.html, so it opens straight from disk
// and in viewers that load a single file without the assets beside it.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), viteSingleFile()],
});
