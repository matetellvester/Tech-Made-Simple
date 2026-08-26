import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const siteUrl = process.env.GITHUB_ACTIONS === 'true'
  ? 'https://matetellvester.github.io/Tech-Made-Simple/'
  : 'https://tech-made-simple-john-longakit.jdedusma.chatgpt.site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Tech Made Simple — Student Technology Guides',
    template: '%s — Tech Made Simple',
  },
  description: 'Practical technology, cybersecurity, AI, and computer skills explained clearly for college students by John Rich G. Longakit.',
  authors: [{ name: 'John Rich G. Longakit' }],
  creator: 'John Rich G. Longakit',
  openGraph: {
    title: 'Tech Made Simple',
    description: 'Simple tech. Smarter student life.',
    type: 'website',
    url: '/',
    images: [{ url: `${basePath}/og.png`, width: 1730, height: 910, alt: 'Tech Made Simple — Simple tech. Smarter student life.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech Made Simple',
    description: 'Simple tech. Smarter student life.',
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
