import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Adil's portfolio",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
