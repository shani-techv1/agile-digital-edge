import { Plus_Jakarta_Sans, Archivo_Black, Manrope } from "next/font/google";
import Script from "next/script";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ChatWidget from "../../components/ChatWidget";
import JsonLd from "../../components/seo/JsonLd";
import UtmCapture from "../../components/seo/UtmCapture";
import TrackClicks from "../../components/analytics/TrackClicks";
import "../globals.css";
import { gaMeasurementId } from "../../lib/analytics";
import { defaultSiteMetadata } from "../../lib/seo";
import { organizationSchema, websiteSchema } from "../../lib/schema";
import { readGlobal } from "../../lib/content";
import { getHubAvailability } from "../../lib/hubs";
import { navGroups } from "../../data/nav-menu";
import { marketLinks } from "../../data/site-pages";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const archivo = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = defaultSiteMetadata;

// Lets static pages pick up navigation changes even if an on-demand refresh is missed.
export const revalidate = 3600;

export default async function FrontendLayout({ children }) {
  const [settings, hubs] = await Promise.all([readGlobal("siteSettings"), getHubAvailability()]);
  const gaId = gaMeasurementId();

  return (
    <html lang="en" className={`${archivo.variable} ${manrope.variable}`}>
      <body className={`${jakarta.variable} font-sans antialiased text-white`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-black">
          Skip to content
        </a>
        <JsonLd data={[organizationSchema(settings || {}), websiteSchema(settings || {})]} />
        <UtmCapture />
        <TrackClicks />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
        <Script
          id="microsoft-clarity"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "ypuu1ef5yj");`,
          }}
        />
        <Header hubs={hubs} serviceGroups={navGroups} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer hubs={hubs} markets={marketLinks} />
        <ChatWidget />
      </body>
    </html>
  );
}
