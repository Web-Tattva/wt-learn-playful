import { Outfit, Plus_Jakarta_Sans } from "next/font/google";

const heading = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
  display: "swap",
});

export const fontVariables = `${heading.variable} ${body.variable}`;
