// Meta Pixel.
//
// Loaded from here rather than pasted into every <head>: this site builds 34
// static HTML pages, so the snippet would have to live in index.html AND in
// scripts/build-pages.mjs, and the two would drift the first time one changed.
// The site is client-rendered anyway, so firing once React boots costs nothing
// a visitor could perceive.
//
// This is disclosed in /privacy/. If what this file tracks ever changes, that
// page changes in the same commit -- a policy that lags the tracking is the
// failure POPIA actually cares about.

export const PIXEL_ID = '3215680471959616'

type Fbq = {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue: unknown[]
  loaded?: boolean
  version?: string
  push?: unknown
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

let started = false

/**
 * Stands up the same queue-then-load shim Meta's own snippet uses, so calls
 * made before fbevents.js arrives are replayed rather than dropped.
 */
export function initPixel() {
  if (started || typeof window === 'undefined') return
  started = true
  if (window.fbq) return

  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  } as Fbq
  fbq.queue = []
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.push = fbq

  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)

  fbq('init', PIXEL_ID)
  fbq('track', 'PageView')
}

/**
 * A real enquiry, not a page view. Meta optimises delivery against whatever
 * event you report, so firing this on load would teach it to find people who
 * open the page and leave -- which is the opposite of the point.
 */
export function trackLead() {
  window.fbq?.('track', 'Lead')
}
