// Set by Vite at build time (see vite.config.ts); "dev" where Vite did not build, as in unit tests.
declare const __APP_VERSION__: string | undefined;
declare const __APP_COMMIT__: string | undefined;

export const VERSION =
	typeof __APP_VERSION__ === "string" ? __APP_VERSION__ : "dev";
export const COMMIT = typeof __APP_COMMIT__ === "string" ? __APP_COMMIT__ : "";
