import type { PostHog } from 'posthog-js'

// Cookie-free visit counting for iansagabaen.com (added 2026-12-07).
// Same shared PostHog project as the other apps; this site is told apart by
// the "$host" property (iansagabaen.com) and the "site" property below.
//
// Privacy settings, from PostHog's posthog-js config reference
// (https://posthog.com/docs/libraries/js/1.x.x.md, PostHogConfig):
//   persistence: 'memory'            nothing is written to cookies, localStorage or sessionStorage
//   autocapture: false               no automatic click or text capture
//   disable_session_recording: true  no recordings
//   disable_surveys: true            no survey pop-ups
//   respect_dnt: true                honour the browser's Do Not Track signal
//   person_profiles: 'identified_only'  no person profile is built for anonymous visitors
//   capture_pageleave: false         pageviews only, no leave events
// The public project key below is meant to be public (it can only send events).
const POSTHOG_PUBLIC_KEY = 'phc_rjz8QTkmZjT6VquHi3s4F7ZydGHRUB5FLF6ySKVNsJiB'
const POSTHOG_HOST = 'https://us.i.posthog.com'

let started = false
let client: PostHog | null = null

export function initAnalytics(): void {
  if (started) return
  // Skip local development so test clicks do not count as visitors.
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host.endsWith('.localhost')) return
  started = true

  // Loaded after the page is up (own file), so the visible page is never held back.
  void import('posthog-js').then(({ default: posthog }) => {
    posthog.init(POSTHOG_PUBLIC_KEY, {
      api_host: POSTHOG_HOST,
      persistence: 'memory',
      autocapture: false,
      capture_pageview: 'history_change',
      capture_pageleave: false,
      disable_session_recording: true,
      disable_surveys: true,
      respect_dnt: true,
      person_profiles: 'identified_only',
      loaded: (ph) => {
        ph.register({ site: 'iansagabaen.com' })
      },
    })
    client = posthog
  })

  // A few safe click events, recorded from one listener. Only the kind of link
  // (and the destination site's name) is sent: never page text, form content or
  // anything a visitor types.
  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const link = target.closest('a[href]')
    if (!link) return
    const href = link.getAttribute('href') || ''

    if (href.startsWith('mailto:')) {
      track('portfolio_contact_email_clicked')
      return
    }
    if (!/^https?:\/\//i.test(href)) return

    let destination = ''
    try {
      destination = new URL(href).hostname.replace(/^www\./, '')
    } catch {
      return
    }
    if (destination === 'iansagabaen.com') return
    if (destination.endsWith('linkedin.com')) {
      track('portfolio_social_clicked', { network: 'linkedin' })
    } else if (destination.endsWith('instagram.com')) {
      track('portfolio_social_clicked', { network: 'instagram' })
    } else {
      track('portfolio_project_link_clicked', { destination })
    }
  })
}

export function track(eventName: string, properties?: Record<string, string>): void {
  if (!client) return
  client.capture(eventName, properties)
}
