import { CSSProperties, Suspense } from 'react';
import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import Script from 'next/script';
import { GoogleTagManager } from '@next/third-parties/google';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';

import { cssTheme, theme } from '@/constants/theme';

import { Section } from '@/components/section';
import styles from './page.module.scss';

import './globals.css';
import { WhatsappButton } from '../components/whatsapp-button';

export const metadata: Metadata = {
  title: 'Consórcio Rovema Bank',
  description: 'Consórcio Rovema Bank: Grandioso por inteiro.',
};

const googleTagManagerId = process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID || '';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {googleTagManagerId && <GoogleTagManager gtmId={googleTagManagerId} />}
      {googleTagManagerId && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleTagManagerId}`}
          strategy="afterInteractive"
        />
      )}
      <head>
      <Script
        id="gtm-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5NSF4CM');
          `,
        }}
      />
      </head>
      <body>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5NSF4CM" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>
        <Suspense fallback={null}>
          <AntdRegistry>
            <ConfigProvider theme={theme}>
              <div style={cssTheme as CSSProperties} className={styles.root}>
                <WhatsappButton link='https://api.whatsapp.com/send?phone=551150391341' />
                <Section>{children}</Section>
              </div>
            </ConfigProvider>
          </AntdRegistry>
        </Suspense>
        {googleTagManagerId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || [];   function gtag(){dataLayer.push(arguments);}   gtag('js', new Date());   gtag('config', '${googleTagManagerId}');`,
            }}
          />
        )}
        <Script src="//js.hs-scripts.com/8573517.js" id="hs-script-loader" />
      </body>
    </html>
  );
}
