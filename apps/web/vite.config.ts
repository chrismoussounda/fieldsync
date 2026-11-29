import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const { version } = JSON.parse(
	readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
);

export default defineConfig({
	// Which FieldSync this is, shown in the landing footer.
	define: {
		__APP_VERSION__: JSON.stringify(version),
		__APP_COMMIT__: JSON.stringify(
			(process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7),
		),
	},
	resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
	plugins: [
		react(),
		tailwindcss(),
		VitePWA({
			registerType: "autoUpdate",
			// Icons in every size, generated from the logo at build time.
			pwaAssets: { image: "public/logo.svg" },
			manifest: {
				name: "FieldSync",
				short_name: "FieldSync",
				description: "Work orders that keep working offline.",
				theme_color: "#0f6b4f",
				background_color: "#f4f6f4",
				display: "standalone",
			},
			workbox: {
				// Any screen opens offline; API calls always go to the network.
				navigateFallback: "/index.html",
				navigateFallbackDenylist: [/^\/api\//],
				globPatterns: ["**/*.{js,css,html,svg,png,ico}"],
			},
		}),
	],
	// `vite preview` reuses this proxy, so the built app runs against a local API too.
	server: {
		// The API runs on its own port in development; same origin for the app.
		proxy: {
			"/api": {
				target: process.env.FIELDSYNC_API ?? "http://127.0.0.1:3000",
				rewrite: (path) => path.replace(/^\/api/, ""),
			},
		},
	},
});
