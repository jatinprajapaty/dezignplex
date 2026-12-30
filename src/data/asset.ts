/** Resolves a file in public/assets against Vite's base URL, so paths work on nested routes too. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}assets/${p}`;
