import './globals.css';

export const metadata = {
  title: 'Pratham Singh · Performance Marketing Specialist',
  description:
    'Portfolio of Pratham Singh, performance marketer for D2C and B2B. ROAS scaled from 2.2x to 4.2x, cost per lead down 20%, high-intent lead relevance up from 8% to 45%.',
  openGraph: {
    title: 'Pratham Singh · Performance Marketing Specialist',
    description: 'D2C growth and B2B lead generation through Meta Ads, Google Ads, GA4 and CRM automation.',
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#05070d' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@500;600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
