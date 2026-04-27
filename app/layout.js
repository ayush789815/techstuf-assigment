import { Inter, Press_Start_2P } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});
const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-press-start',
});

export const metadata = {
  title: 'Pokémon Data Explorer',
  description: 'Browse, search, and explore the world of Pokémon',
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className={`${inter.variable} ${pressStart2P.variable} font-sans`}>
        <main className='min-h-screen'>{children}</main>
      </body>
    </html>
  );
}
