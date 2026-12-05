import { Gloock, Spectral, Barlow_Condensed } from "next/font/google";

/** Self-hosted at build by next/font — no runtime calls to a third party (cookie-free site). */
export const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--f-display", display: "swap" });
export const spectral = Spectral({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--f-body", display: "swap" });
export const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-label", display: "swap" });
