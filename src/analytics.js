// Google tag container GTM-5BHNF752 (created with the Google Analytics stream,
// sends data to the GA4 property G-RSEFKQHR4K, Enhanced measurement on).
// It already tracks page views, scrolls, outbound clicks, downloads and more.
//
// - Loads only in the production build (the live site), never on localhost.
// - Skipped for visitors whose browser sends "Do Not Track".
// - track() sends our own events (resume, WhatsApp, email...) as standard
//   gtag events, which the Google tag in the container forwards to Analytics.

const GTM_ID = import.meta.env.VITE_GTM_ID || 'GTM-5BHNF752'

export const analyticsEnabled = Boolean(GTM_ID) && import.meta.env.PROD

export function initAnalytics() {
  if (!analyticsEnabled || typeof window === 'undefined' || window.__gtmStarted) return
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return
  window.__gtmStarted = true

  window.dataLayer = window.dataLayer || []
  // gtag() pushes its arguments object, which is the format the Google tag reads
  window.gtag = function gtag() { window.dataLayer.push(arguments) }

  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
  document.head.appendChild(s)
}

// Send a custom event, e.g. track('whatsapp_click', { place: 'contact' }).
// Does nothing when analytics is off.
export function track(name, params = {}) {
  if (typeof window !== 'undefined' && window.__gtmStarted && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}
