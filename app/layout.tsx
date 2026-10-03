import type { Metadata } from 'node_modules/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Secure Portal',
  description: 'Authentication Flow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
