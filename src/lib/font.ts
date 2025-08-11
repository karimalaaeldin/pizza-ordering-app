import { Alexandria, Roboto } from "next/font/google";

export const roboto = Roboto({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    preload: true,
});

export const alexandria = Alexandria({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    preload: true,
});