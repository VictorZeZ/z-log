import localFont from "next/font/local";

export const quicksand = localFont({
  src: [
    {
      path: "../../public/fonts/Quicksand/Quicksand-VariableFont.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-quicksand",
  display: "swap",
});

export const inter = localFont({
  src: [
    {
      path: "../../public/fonts/Inter/Inter-VariableFont.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const roboto = localFont({
  src: [
    {
      path: "../../public/fonts/Roboto/Roboto-VariableFont.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-roboto",
  display: "swap",
});

export const spaceGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/SpaceGrotesk/SpaceGrotesk-VariableFont.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});
