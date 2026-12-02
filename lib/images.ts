import manifest from "./image-manifest.json";

export type PhotoName = keyof typeof manifest;
export { manifest };
