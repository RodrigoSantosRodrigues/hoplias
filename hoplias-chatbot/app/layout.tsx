import { Toaster } from 'sonner';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

import './globals.css';
import './product.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'mediaelement/build/mediaelementplayer.min.css';
import 'rc-slider/assets/index.css';
import 'braft-editor/dist/index.css';
import 'react-datepicker/dist/react-datepicker.css';
import './chatbot-overrides.css';
import './product-components.css';
import './auth-form.css';
import './editor-canvas.css';
import { SessionProvider } from 'next-auth/react';
import Providers from './product/providers';

export const metadata: Metadata = {
  metadataBase: new URL('https://chat.vercel.ai'),
  title: 'Hoplias',
  description: 'Hoplias Next.js chatbot template using the AI SDK.',
};

export const viewport = {
  maximumScale: 1, // Disable auto-zoom on mobile Safari
};

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
});

const LIGHT_THEME_COLOR = 'hsl(0 0% 100%)';
const DARK_THEME_COLOR = 'hsl(240deg 10% 3.92%)';
const THEME_COLOR_SCRIPT = `\
(function() {
  var html = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
  }
  function updateThemeColor() {
    var isDark = html.classList.contains('dark');
    meta.setAttribute('content', isDark ? '${DARK_THEME_COLOR}' : '${LIGHT_THEME_COLOR}');
  }
  var observer = new MutationObserver(updateThemeColor);
  observer.observe(html, { attributes: true, attributeFilter: ['class'] });
  updateThemeColor();
})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // `next-themes` injects an extra classname to the body element to avoid
      // visual flicker before hydration. Hence the `suppressHydrationWarning`
      // prop is necessary to avoid the React hydration mismatch warning.
      // https://github.com/pacocoursey/next-themes?tab=readme-ov-file#with-app
      suppressHydrationWarning
      className={`${geist?.variable ?? ''} ${geistMono?.variable ?? ''}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_COLOR_SCRIPT,
          }}
        />
        <link rel="stylesheet" href="/assets/fonts/fontawesome/css/all.css" />
        <link rel="stylesheet" href="/assets/fonts/simple-line-icons/css/simple-line-icons.css" />
        <link rel="stylesheet" href="/assets/fonts/iconsmind-s/css/iconsminds.css" />
        <link rel="stylesheet" href="/fonts/nunito/nunito.css" />
      </head>
      <body className={`antialiased ${geist?.variable ?? ''} ${geistMono?.variable ?? ''}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="top-center" />
          <SessionProvider>
            <Providers>{children}</Providers>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
