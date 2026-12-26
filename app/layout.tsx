import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './globals.css';

const description = 'Olti Hashani and Yll Ahmeti make websites and online shops in Prishtina. Try the ones we have made.';

export const metadata: Metadata = {
  metadataBase: new URL('https://oltihashani.vercel.app'),
  title: 'OY Web Tech: websites by Olti and Yll',
  description,
  openGraph: { title: 'OY Web Tech', description, type: 'website', siteName: 'OY Web Tech' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#1b3fd8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
