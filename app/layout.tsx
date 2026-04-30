import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sushi Express - Fresh Sushi Delivered Fast',
  description: 'Authentic, affordable sushi made fresh daily. Quick service, quality ingredients.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
