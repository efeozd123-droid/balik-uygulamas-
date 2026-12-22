import {fileURLToPath} from "node:url";
import {defineConfig} from "vitest/config";

export default defineConfig({
    resolve : {alias : {"@" : fileURLToPath(new URL("./src", import.meta.url))}},
    test : {
        environment : "edge-runtime", // Convex fonksiyonlarının çalıştığı ortama benzer
        include : ["tests/**/*.test.ts"],
    },
});
