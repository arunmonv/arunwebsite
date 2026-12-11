// Google Tag Manager (container GTM-5BHNF752).
// Tag Manager loads Google Analytics and any other tags you set up inside the
// GTM dashboard, so no code change is needed to add or change tags later.
//
// - Loads only in the production build (the live site), never on localhost.
// - Skipped for visitors whose browser sends "Do Not Track".
// - Click events are pushed to the dataLayer; create triggers for them in GTM
//   (see the README notes in the chat) so they reach Google Analytics.

const GTM_ID = import.meta.env.VITE_GTM_ID || 'GTM-5BHNF752'

export const analyticsEnabled = Boolean(GTM_ID) && import.meta.env.PROD

export function initAnalytics() {
  if (!analyticsEnabled || typeof window === 'undefined' || window.__gtmStarted) return
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return
  window.__gtmStarted = true

  // standard Tag Manager loader
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
  document.head.appendChild(s)
}

// Send a custom event to Tag Manager, e.g. track('whatsapp_click', { place: 'contact' }).
// Does nothing when analytics is off.
export function track(name, params = {}) {
  if (typeof window !== 'undefined' && window.__gtmStarted) {
    window.dataLayer.push({ event: name, ...params })
  }
}
