"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";

import { useColorMode } from "@/components/ThemeRegistry";

import "./CookieConsentBanner.css";

const texts = {
  fr: {
    title: "Nous respectons votre vie privée",
    description:
      "Nous utilisons des cookies de mesure d'audience (Google Analytics) et publicitaires (Google AdSense). Ils ne sont déposés qu'avec votre accord.",
    acceptAll: "Tout accepter",
    rejectAll: "Tout refuser",
    manage: "Personnaliser",
    modalTitle: "Préférences de cookies",
    save: "Enregistrer mes choix",
    necessaryTitle: "Cookies strictement nécessaires",
    necessaryDesc: "Indispensables au fonctionnement du site (langue, thème). Ils ne peuvent pas être désactivés.",
    analyticsTitle: "Mesure d'audience",
    analyticsDesc: "Google Analytics nous aide à comprendre comment le site est utilisé, de manière agrégée.",
    adsTitle: "Publicité",
    adsDesc: "Google AdSense affiche des annonces et peut utiliser des cookies pour les personnaliser.",
    moreTitle: "Plus d'informations",
    moreDesc: "Pour toute question sur cette politique, contactez-nous via la page contact.",
  },
  en: {
    title: "We respect your privacy",
    description:
      "We use analytics cookies (Google Analytics) and advertising cookies (Google AdSense). They are only set with your consent.",
    acceptAll: "Accept all",
    rejectAll: "Reject all",
    manage: "Customize",
    modalTitle: "Cookie preferences",
    save: "Save my choices",
    necessaryTitle: "Strictly necessary cookies",
    necessaryDesc: "Required for the site to work (language, theme). They cannot be disabled.",
    analyticsTitle: "Analytics",
    analyticsDesc: "Google Analytics helps us understand, in aggregate, how the site is used.",
    adsTitle: "Advertising",
    adsDesc: "Google AdSense displays ads and may use cookies to personalize them.",
    moreTitle: "More information",
    moreDesc: "For any question about this policy, contact us through the contact page.",
  },
  it: {
    title: "Rispettiamo la tua privacy",
    description:
      "Utilizziamo cookie di analisi (Google Analytics) e pubblicitari (Google AdSense). Vengono impostati solo con il tuo consenso.",
    acceptAll: "Accetta tutto",
    rejectAll: "Rifiuta tutto",
    manage: "Personalizza",
    modalTitle: "Preferenze sui cookie",
    save: "Salva le mie scelte",
    necessaryTitle: "Cookie strettamente necessari",
    necessaryDesc: "Indispensabili per il funzionamento del sito (lingua, tema). Non possono essere disattivati.",
    analyticsTitle: "Analisi del traffico",
    analyticsDesc: "Google Analytics ci aiuta a capire come viene utilizzato il sito in forma aggregata.",
    adsTitle: "Pubblicità",
    adsDesc: "Google AdSense mostra annunci e può utilizzare i cookie per personalizzarli.",
    moreTitle: "Maggiori informazioni",
    moreDesc: "Per qualsiasi domanda su questa informativa, contattaci tramite la pagina contatti.",
  },
};

const buildTranslation = (c) => ({
  consentModal: {
    title: c.title,
    description: c.description,
    acceptAllBtn: c.acceptAll,
    acceptNecessaryBtn: c.rejectAll,
    showPreferencesBtn: c.manage,
  },
  preferencesModal: {
    title: c.modalTitle,
    acceptAllBtn: c.acceptAll,
    acceptNecessaryBtn: c.rejectAll,
    savePreferencesBtn: c.save,
    sections: [
      { title: c.necessaryTitle, description: c.necessaryDesc, linkedCategory: "necessary" },
      { title: c.analyticsTitle, description: c.analyticsDesc, linkedCategory: "analytics" },
      { title: c.adsTitle, description: c.adsDesc, linkedCategory: "advertising" },
      { title: c.moreTitle, description: c.moreDesc },
    ],
  },
});

export default function CookieConsentBanner({ locale, gaId, gtmId, adsenseClient }) {
  const { mode } = useColorMode();
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const [adsAllowed, setAdsAllowed] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("cc--darkmode", mode === "dark");
  }, [mode]);

  useEffect(() => {
    const sync = () => {
      setAnalyticsAllowed(CookieConsent.acceptedCategory("analytics"));
      setAdsAllowed(CookieConsent.acceptedCategory("advertising"));
    };

    CookieConsent.run({
      revision: 1,
      guiOptions: {
        consentModal: { layout: "box inline", position: "bottom left", equalWeightButtons: true, flipButtons: false },
        preferencesModal: { layout: "box", equalWeightButtons: true, flipButtons: false },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        advertising: {
          autoClear: {
            cookies: [{ name: /^(__gads|__gpi|IDE|test_cookie)/ }],
          },
        },
        analytics: {
          autoClear: {
            cookies: [{ name: /^(_ga|_gid)/ }],
          },
        },
      },
      language: {
        default: locale in texts ? locale : "fr",
        autoDetect: "document",
        translations: {
          fr: buildTranslation(texts.fr),
          en: buildTranslation(texts.en),
          it: buildTranslation(texts.it),
        },
      },
      onConsent: sync,
      onChange: sync,
    });
  }, [locale]);

  useEffect(() => {
    if (CookieConsent.validConsent()) CookieConsent.setLanguage(locale in texts ? locale : "fr");
  }, [locale]);

  const analytics = !analyticsAllowed
    ? null
    : // GTM takes priority: GA4 should then be configured inside GTM to avoid double counting.
      gtmId
      ? <GoogleTagManager gtmId={gtmId} />
      : gaId
        ? <GoogleAnalytics gaId={gaId} />
        : null;

  return (
    <>
      {analytics}
      {adsAllowed && adsenseClient && (
        <Script
          id="adsense-loader"
          async
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
        />
      )}
    </>
  );
}
