export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00E0FF" />
          <stop offset="100%" stopColor="#6B4CFF" />
        </linearGradient>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00E0FF" />
          <stop offset="1" stopColor="#6B4CFF" />
        </linearGradient>
      </defs>
      <symbol id="vicon" viewBox="0 0 200 160">
        <path d="M 40 45 L 100 140 L 160 45" stroke="url(#arcGrad)" strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 60 35 Q 100 5 140 35" stroke="url(#arcGrad)" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.5" />
        <path d="M 72 25 Q 100 0 128 25" stroke="url(#arcGrad)" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.28" />
      </symbol>
      <symbol id="f-speed" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M12 12l4-4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" /></symbol>
      <symbol id="f-shield" viewBox="0 0 24 24"><path d="M12 3l8 4v5.5c0 4.5-3.2 8-8 9.5-4.8-1.5-8-5-8-9.5V7l8-4z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="f-devices" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
      <symbol id="sb-wifi" viewBox="0 0 24 16"><path d="M12 14l0-0.01M4 8a12 12 0 0116 0M7 11a8 8 0 0110 0" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></symbol>
      <symbol id="sb-bat" viewBox="0 0 24 12"><rect x="2" y="2" width="18" height="8" rx="2" stroke="currentColor" fill="none" strokeWidth="1.5" /><rect x="3" y="3" width="14" height="6" rx="1" fill="currentColor" /><rect x="21" y="4" width="2" height="4" rx="1" fill="currentColor" /></symbol>
      <symbol id="sb-sig" viewBox="0 0 16 12"><path d="M2 10v-2M5 10v-4M8 10v-6M11 10v-8M14 10v-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" /></symbol>
      <symbol id="d-phone" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M11 18h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
      <symbol id="d-router" viewBox="0 0 24 24"><rect x="3" y="13" width="18" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M7 16h.01M17 13v-3a5 5 0 00-10 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
      <symbol id="d-laptop" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M2 19h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
      <symbol id="d-unknown" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" /></symbol>
      <symbol id="ei-check" viewBox="0 0 24 24"><path d="M5 12l4 4L19 7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="ei-cross" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" /></symbol>
      <symbol id="ei-star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" stroke="none" /></symbol>
      <symbol id="ei-bolt" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.8" fill="currentColor" strokeLinejoin="round" /></symbol>
      <symbol id="ei-apple" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="currentColor" /></symbol>
      <symbol id="ei-android" viewBox="0 0 24 24"><path d="M6 10c0-3.3 2.7-6 6-6s6 2.7 6 6v8H6v-8zM9 3L8 5M15 3l1 2M9 14h.01M15 14h.01M4 10v5M20 10v5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></symbol>
      <symbol id="ei-play" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.195 12l2.503-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" fill="currentColor" /></symbol>
      <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" /></symbol>
      <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none" /><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></symbol>
      <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" /><path d="M8 11V7a4 4 0 018 0v4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></symbol>
    </svg>
  )
}
