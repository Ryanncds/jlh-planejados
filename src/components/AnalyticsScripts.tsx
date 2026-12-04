import Script from "next/script";

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;
const ADS_ID_PATTERN = /^AW-[0-9]+$/i;

export function AnalyticsScripts() {
  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
  const rawAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ?? "";

  const gaId = GA_ID_PATTERN.test(rawGaId) ? rawGaId : "";
  const adsId = ADS_ID_PATTERN.test(rawAdsId) ? rawAdsId : "";

  const primaryTagId = gaId || adsId;
  if (!primaryTagId) {
    return null;
  }

  const configCalls = [
    gaId ? `gtag('config', '${gaId}');` : "",
    adsId ? `gtag('config', '${adsId}');` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const initScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;

var consentDefaults = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
};

try {
  var cookieEntry = document.cookie
    .split('; ')
    .find(function (row) { return row.indexOf('jlh_consent_v1=') === 0; });
  var rawConsent = cookieEntry
    ? decodeURIComponent(cookieEntry.slice('jlh_consent_v1='.length))
    : window.localStorage.getItem('jlh_consent_v1');

  if (rawConsent) {
    var parsed = JSON.parse(rawConsent);
    if (parsed && parsed.version === 1) {
      consentDefaults.analytics_storage = parsed.analytics ? 'granted' : 'denied';
      var adState = parsed.marketing ? 'granted' : 'denied';
      consentDefaults.ad_storage = adState;
      consentDefaults.ad_user_data = adState;
      consentDefaults.ad_personalization = adState;
    }
  }
} catch (e) {}

gtag('consent', 'default', consentDefaults);
gtag('js', new Date());
${configCalls}
`;

  return (
    <>
      <Script id="jlh-google-consent-init" strategy="afterInteractive">
        {initScript}
      </Script>
      <Script
        id="jlh-gtag-js"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
          primaryTagId
        )}`}
        strategy="afterInteractive"
      />
    </>
  );
}
