import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Zavios Resto Café | Good Food. Great Coffee. Brighter Moods.",
    template: "%s | Zavios Resto Café",
  },
  description:
    "ZAVIOS Resto Café in Kasaragod, Kerala — blending retro charm with a modern café experience. Enjoy authentic flavours, artisan coffee, and warm hospitality.",
  keywords: [
    "Zavios Resto Café",
    "Zavios",
    "Resto Café Kasaragod",
    "Café in Kasaragod",
    "Artisan Coffee",
    "Modern Dining Kerala",
  ],
  icons: {
    icon: "/images/zavios-logo-clean.png",
    apple: "/images/zavios-logo-clean.png",
  },
  openGraph: {
    title: "Zavios Resto Café | Good Food. Great Coffee. Brighter Moods.",
    description:
      "ZAVIOS Resto Café in Kasaragod, Kerala — blending retro charm with a modern café experience. Enjoy authentic flavours, artisan coffee, and warm hospitality.",
    siteName: "Zavios Resto Café",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;1,6..96,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream text-ink selection:bg-gold/40 selection:text-forest">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

