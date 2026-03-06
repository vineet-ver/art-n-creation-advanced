import type { Metadata } from "next";
import { Poppins, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins"
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "Art 'n' Creation | Premium Art Academy",
  description: "Unleash creativity through drawing, painting, and crafts at Art 'n' Creation. Local art classes in Mayur Vihar Phase-2.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} ${playfair.variable} font-sans antialiased text-midnight-black custom-scrollbar bg-soft-cream selection:bg-deep-purple selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
