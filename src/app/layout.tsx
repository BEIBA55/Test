import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Serendale.ai — AI-based Blockchain Platform | Scalable & Secure',
  description:
    'Our technology performs fast blockchain (120K TPS) with guaranteed AI-based data security. Proof of Stake consensus enables unlimited speeds. Get started today.',
  openGraph: {
    title: 'Serendale.ai — AI-based Blockchain Platform',
    description:
      'Fast blockchain technology with AI-based data security. Proof of Stake for unlimited speeds.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="font-sans">
      <body style={{ fontFamily: "'Montserrat', sans-serif" }}>{children}</body>
    </html>
  );
}
