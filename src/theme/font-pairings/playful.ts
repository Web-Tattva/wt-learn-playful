import { Fredoka, Nunito } from "next/font/google";

const heading = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
  display: "swap",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
  display: "swap",
});

export const fontVariables = `${heading.variable} ${body.variable}`;
