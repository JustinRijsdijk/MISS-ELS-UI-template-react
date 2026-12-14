import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // relative paths: FiveM serves the theme from nui://<resource>/dist/
  base: "./",
  build: { target: "chrome103" },
});
