import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Stardust Geocoder",
    description: "Convert any address on Earth to coordinates.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={clsx(inter.className, "min-h-screen")}>
                <div className="stars" />
                <div className="stars-2" />
                {children}
            </body>
        </html>
    );
}
