import type {Metadata} from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css'; // Global styles

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'SMKS Muhammadiyah 1 Genteng - Vokasi Islami, Berkemajuan & Berwawasan Digital',
  description: 'Landing Page Resmi SMKS Muhammadiyah 1 Genteng. Sekolah Vokasi Islami, Berkemajuan & Berwawasan Digital dengan 7 Konsentrasi Keahlian Unggulan.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased bg-slate-50/50 text-slate-800 selection:bg-blue-600/10 selection:text-blue-600">
        {children}
      </body>
    </html>
  );
}
