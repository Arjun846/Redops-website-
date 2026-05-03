import { Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingQuoteBtn from '../components/FloatingQuoteBtn';
import ParticleBackground from '../components/ParticleBackground';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-main' });

export const metadata = {
  title: 'Redops | Cybersecurity Services',
  description: 'Premium cybersecurity services including VAPT, Web Pentest, GRC, and Website Development.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <ParticleBackground />
        <Navbar />
        {children}
        <Footer />
        <FloatingQuoteBtn />
      </body>
    </html>
  );
}
