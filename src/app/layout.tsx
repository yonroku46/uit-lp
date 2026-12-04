import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import Script from 'next/script';
import { FB_PIXEL_ID, GA_TRACKING_ID, GOOGLE_ADS_ID } from '@/lib/tracking';
import '../styles/globals.scss';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'UIT-Fukuoka | 福岡のITエンジニア向けキャリア相談所',
    template: '%s | UIT-Fukuoka',
  },
  description:
    'UIT-Fukuokaは、福岡で働きたいITエンジニア（UIターン希望者含む）のためのキャリア相談所兼転職エージェントです。求人紹介を前提としない、無料のキャリア相談を行っています。',
  keywords: [
    '福岡', 'エンジニア', '転職', 'UIターン', 'キャリア相談', 'IT転職', '無料相談'
  ],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: siteUrl,
    siteName: 'UIT-Fukuoka',
    title: 'UIT-Fukuoka | 福岡のITエンジニア向けキャリア相談所',
    description:
      'UIT-Fukuokaは、福岡で働きたいITエンジニア（UIターン希望者含む）のためのキャリア相談所兼転職エージェントです。求人紹介を前提としない、無料のキャリア相談を行っています。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'UIT-Fukuoka | 福岡のITエンジニア向けキャリア相談所',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UIT-Fukuoka | 福岡のITエンジニア向けキャリア相談所',
    description:
      'UIT-Fukuokaは、福岡で働きたいITエンジニア（UIターン希望者含む）のためのキャリア相談所兼転職エージェントです。求人紹介を前提としない、無料のキャリア相談を行っています。',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {/* Google Tag (gtag.js) - Google Analytics & Google Ads */}
        {(GA_TRACKING_ID || GOOGLE_ADS_ID) && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID || GOOGLE_ADS_ID}`}
            />
            <Script
              id="google-tags-base"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  ${GA_TRACKING_ID ? `gtag('config', '${GA_TRACKING_ID}');` : ''}
                  ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ''}
                `,
              }}
            />
          </>
        )}

        {/* Meta Pixel */}
        {FB_PIXEL_ID && (
          <>
            <Script
              id="fb-pixel"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '${FB_PIXEL_ID}');
                  fbq('track', 'PageView');
                `,
              }}
            />
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
