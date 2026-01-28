import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";


const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: 'swap',
});

const mono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: "VANTAGE // ORBITAL",
        template: "%s | VANTAGE"
    },
    description: "High-precision planetary coordinate locator system. Unlocking global asset positioning data with sub-meter accuracy.",
    applicationName: "Vantage Orbital",
    authors: [{ name: "Mutabie Canada Inc.", url: "https://mutabie.ca" }],
    creator: "Mutabie Canada Inc.",
    publisher: "Mutabie Canada Inc.",
    keywords: ["geocoding", "coordinate locator", "latitude longitude finder", "aerospace interface", "mapping tool", "precision location", "mutabiecanada"],
    metadataBase: new URL("https://vantage.mutabie.ca"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "VANTAGE // ORBITAL",
        description: "High-precision planetary coordinate locator system.",
        url: "https://vantage.mutabie.ca",
        siteName: "Vantage Orbital Command",
        locale: "en_CA",
        type: "website",
    },
    // twitter: {
    //     card: "summary_large_image",
    //     title: "VANTAGE // ORBITAL",
    //     description: "High-precision planetary coordinate locator system.",
    //     creator: "@mutabie", // Placeholder if unknown
    // },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} ${mono.variable} min-h-screen bg-zinc-950 font-sans`}>
                {children}
            </body>
        </html>
    );
}
