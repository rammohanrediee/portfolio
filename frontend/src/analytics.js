const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

const isPortfolio = ["rammohanreddy.dev", "www.rammohanreddy.dev"].includes(window.location.hostname);

if (import.meta.env.PROD && isPortfolio && /^G-[A-Z0-9]{10}$/.test(measurementId)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}
