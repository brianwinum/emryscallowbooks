import { Cinzel, EB_Garamond, Alegreya_Sans } from "next/font/google";

export const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-display", display: "swap" });
export const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--f-body", display: "swap" });
export const alegreya = Alegreya_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-label", display: "swap" });
