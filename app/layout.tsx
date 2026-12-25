import type { Metadata } from "next";
import { Lora } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Nav from "@/components/Nav";
import CustomCursor from "@/components/CustomCursor";
import TapEffects from "@/components/mobile/TapEffects";
import StartAtTop from "@/components/mobile/StartAtTop";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const montserrat = localFont({
  src: "./fonts/Montserrat-VariableFont_wght.ttf",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evelyn Swanson | Portfolio",
  description: "UX Designer, Artist, Amateur Golfer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lora.variable} ${montserrat.variable}`}>
        <ThemeProvider>
          <CustomCursor />
          <TapEffects />
          <StartAtTop />
          <Nav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
