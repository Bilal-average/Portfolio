import { Silkscreen } from "next/font/google";
import "./globals.css";

const pixelFont = Silkscreen({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel-engine",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${pixelFont.variable} bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
