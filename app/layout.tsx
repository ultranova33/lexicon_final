import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Literata } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const ui = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-ui' });
const read = Literata({ subsets: ['latin'], variable: '--font-read' });
const display = localFont({ src: '../public/fonts/alaca.otf', variable: '--font-display' });

export const metadata: Metadata = {
  title: 'Lexicon',
  description: 'One short tech read a day, for students and working professionals.',
  appleWebApp: { capable: true, title: 'Lexicon', statusBarStyle: 'default' },
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#FBF5E9' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // apply a saved or system theme before the first paint
  const theme = "try{var t=localStorage.getItem('lx.theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}";
  return (
    <html lang="en" className={`${ui.variable} ${display.variable} ${read.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        {children}
        {/* Vercel Web Analytics. The file only exists on Vercel, once Analytics is turned on there. */}
        {process.env.VERCEL && <script defer src="/_vercel/insights/script.js" />}
      </body>
    </html>
  );
}
