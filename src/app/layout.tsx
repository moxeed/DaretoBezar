import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar, MobileNav } from "@/components/layout/navbar";
import { ParticleField } from "@/components/fantasy/particle-field";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DareTo Bezar — Put Your Cap On It",
  description:
    "A fantasy social collectible game where players battle over ownership of magical vessels by removing and replacing each other's caps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${cinzel.variable} ${inter.variable} antialiased fantasy-bg`}>
        <Providers>
          <ParticleField count={30} />
          <Navbar />
          <main className="relative z-10 pt-16 pb-20 md:pb-8 min-h-screen">
            {children}
          </main>
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
