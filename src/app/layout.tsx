import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'PT. Sahitya Karya Engineering | EPC & Electrical Solutions',
    template: '%s | PT. Sahitya Karya Engineering', // Berguna jika ada multi-halaman seperti About, Contact
  },
  description: 'Credibly reputable contractor company specializing in EPC, Mechanical, and Electrical Maintenance & Engineering services in Indonesia.',
  keywords: [
    'EPC Contractor Indonesia',
    'Mechanical Engineering',
    'Electrical Maintenance',
    'Panel Assembly',
    'Panel LVMDP',
    'Panel MVMDP',
    'Power Transformer',
    'Generator Set',
    'Lightning Protection System',
    'Sahitya Karya Engineering',
    'Kontraktor Listrik Lampung',
    'Kontraktor EPC Tangerang'
  ],
  authors: [{ name: 'PT. Sahitya Karya Engineering' }],
  creator: 'PT. Sahitya Karya Engineering',
  publisher: 'PT. Sahitya Karya Engineering',
  metadataBase: new URL('https://sahityakaryaengineering.com'), // Ganti dengan domain asli jika sudah ada
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID', // Bisa diubah ke 'en_US' jika target audiens utamanya global
    url: '/',
    title: 'PT. Sahitya Karya Engineering | Integrated EPC & Engineering Solution',
    description: 'Credibly reputable contractor company specializing in EPC, Mechanical, and Electrical Maintenance & Engineering services.',
    siteName: 'PT. Sahitya Karya Engineering',
    images: [
      {
        url: '/images/og-sahitya-karya.webp', // Siapkan gambar resolusi 1200x630 di folder public/images
        width: 1200,
        height: 630,
        alt: 'PT. Sahitya Karya Engineering Hero Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PT. Sahitya Karya Engineering | EPC Solutions',
    description: 'Integrated EPC, Mechanical, and Electrical Maintenance & Engineering Solution.',
    images: ['/images/og-sahitya-karya.webp'],
  },
  icons: {
    icon: 'icon.webp', // Pastikan file favicon ada di folder public
    shortcut: 'icon.webp',
    apple: 'icon.webp',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
