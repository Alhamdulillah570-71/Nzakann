/* گوڵزاری نزاکان — کۆمەڵە ئایکۆنی ناوخۆ (SVG، ئۆفڵاین) */
(function () {
  // every icon ships with intrinsic 24x24 so it never balloons when a container
  // forgets to size it; CSS width/height still overrides where needed.
  const s = (body, opts = '') =>
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${opts}>${body}</svg>`;
  const f = (body) =>
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">${body}</svg>`;

  const I = {
    /* ===== collection emblems ===== */
    crescent: s('<path d="M16.5 3.2a8.5 8.5 0 1 0 4.3 12.6A6.8 6.8 0 0 1 16.5 3.2Z"/><path d="M18.4 7.6l.74 1.6 1.72.2-1.27 1.2.32 1.7-1.51-.84-1.5.85.31-1.71-1.27-1.2 1.73-.2.72-1.6Z"/>'),
    gem: s('<path d="M6 3h12l3 5-9 13L3 8l3-5Z"/><path d="M3 8h18"/><path d="M9 3 7.5 8 12 21l4.5-13L15 3"/>'),
    mountain: s('<path d="M3 19h18"/><path d="M3 19 9.5 7l3.4 6 2-3.2L21 19"/><path d="m9.5 7 1.7 3.1"/>'),

    /* ===== 100 duaa sections ===== */
    mosque: s('<path d="M12 2.4c2.4 2.1 3.9 3.7 3.9 5.8 0 1.6-1.7 2.5-3.9 2.5S8.1 9.8 8.1 8.2c0-2.1 1.5-3.7 3.9-5.8Z"/><path d="M4 21v-7.2A8 8 0 0 1 20 13.8V21"/><path d="M3 21h18"/><path d="M9.5 21v-3a2.5 2.5 0 0 1 5 0v3"/><path d="M4 13.5v7.5M20 13.5v7.5"/>'),
    /* hands raised / cupped in dua — replaces the old upload-looking glyph */
    hands: s('<path d="M5 8.6C5 14.1 8.1 19 12 19s7-4.9 7-10.4"/><path d="M5 8.6a1.55 1.55 0 0 1 3.1 0v2.1"/><path d="M19 8.6a1.55 1.55 0 0 0-3.1 0v2.1"/><path d="M12 2.6v3.2M10.4 4.2h3.2"/>'),
    book: s('<path d="M4 5a2 2 0 0 1 2-2h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/><path d="M9 7.2h6M9 10.2h6"/>'),
    globe: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/>'),
    family: s('<circle cx="7.5" cy="6.8" r="2.3"/><circle cx="16.5" cy="6.8" r="2.3"/><path d="M3.6 19v-1.8a3.9 3.9 0 0 1 7.8 0V19M12.6 19v-1.8a3.9 3.9 0 0 1 7.8 0V19"/>'),
    'heart-hand': s('<path d="M12 8.6c-1-2-4.3-2-4.3.5 0 1.8 2.6 3.6 4.3 4.7 1.7-1.1 4.3-2.9 4.3-4.7 0-2.5-3.3-2.5-4.3-.5Z"/><path d="M3 13.5V19M3 15.4h6.4l2.5 1 5.6-1.7a1.35 1.35 0 0 0-.8-2.55l-4 1.15"/>'),
    'shield-heart': s('<path d="M12 3 5 5.8v5c0 4.4 3 8.5 7 10 4-1.5 7-5.6 7-10v-5L12 3Z"/><path d="M12 13.6c-1.1-1-2.7-1.9-2.7-3.3 0-1.6 2-1.7 2.7-.4.7-1.3 2.7-1.2 2.7.4 0 1.4-1.6 2.3-2.7 3.3Z"/>'),
    'shield-plus': s('<path d="M12 3 5 5.8v5c0 4.4 3 8.5 7 10 4-1.5 7-5.6 7-10v-5L12 3Z"/><path d="M12 8.4v5M9.5 10.9h5"/>'),
    flame: s('<path d="M12 2.6c1.4 3 4.6 4.6 4.6 8.6A4.6 4.6 0 0 1 12 16.2a4.6 4.6 0 0 1-4.6-4.6c0-1.7 1-3.3 1.9-4.2.2 1 .7 1.7 1.4 2.3.7-1.7.5-3.9-.3-5.4 1.6.6 2.5 1.7 3 2.9.8-1 1-2.6.6-4.6Z"/>'),
    shield: s('<path d="M12 3 5 5.8v5c0 4.4 3 8.5 7 10 4-1.5 7-5.6 7-10v-5L12 3Z"/>'),

    /* ===== gawhary sections ===== */
    scroll: s('<path d="M7 4h10a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H7"/><path d="M7 4a2 2 0 0 0-2 2v1.2h3"/><path d="M16 20a3 3 0 0 1-3-3V6"/><path d="M9 9.5h6M9 12.5h6"/>'),
    star: s('<path d="M12 3.6l2.47 5.01 5.53.8-4 3.9.94 5.49L12 16.2l-4.95 2.6.94-5.49-4-3.9 5.53-.8L12 3.6Z"/>'),
    /* prayer niche (mihrab) + motif — for "duas within prayer" */
    pray: s('<path d="M6.5 21V8a5.5 5.5 0 0 1 11 0v13"/><path d="M5.5 21h13"/><path d="M12 7.4 14 10.4h-4L12 7.4Z"/><path d="M9.8 21v-3.2a2.2 2.2 0 0 1 4.4 0V21"/>'),
    crescent: s('<path d="M16.5 3.2a8.5 8.5 0 1 0 4.3 12.6A6.8 6.8 0 0 1 16.5 3.2Z"/><path d="M18.4 7.6l.74 1.6 1.72.2-1.27 1.2.32 1.7-1.51-.84-1.5.85.31-1.71-1.27-1.2 1.73-.2.72-1.6Z"/>'),
    sparkle: s('<path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/><path d="M18.6 14.4l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z"/>'),
    sunmoon: s('<path d="M10 4.2a6 6 0 1 0 5.4 9.4A5 5 0 0 1 10 4.2Z"/><circle cx="17.5" cy="6.8" r="2"/><path d="M17.5 3.4v1M17.5 9.2v1M21 6.8h-1M15 6.8h-1M19.9 4.4l-.7.7M15.8 8.5l-.7.7M19.9 9.2l-.7-.7M15.8 5.1l-.7-.7"/>'),

    /* ===== arafah sections ===== */
    layers: s('<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="M3 13l9 5 9-5"/>'),
    user: s('<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>'),
    /* sunrise = relief after grief */
    calm: s('<path d="M3 18.5h18"/><path d="M6.5 18.5a5.5 5.5 0 0 1 11 0"/><path d="M12 5.5v2.2M5.2 8.3l1.5 1.5M18.8 8.3l-1.5 1.5M2.6 14h2M19.4 14h2"/>'),
    /* open hand receiving a coin = provision (rizq) */
    wheat: s('<path d="M4 13.6V16a2 2 0 0 0 2 2h6.5l4-1.4a1.3 1.3 0 0 0-.8-2.45L13 15"/><path d="M4 14.4h5l2 .8"/><circle cx="15.5" cy="7" r="3"/><path d="M15.5 5.7v2.6M14.2 7h2.6"/>'),
    people: s('<circle cx="9" cy="8" r="2.6"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 6.3a2.6 2.6 0 0 1 0 5M16.5 14c2.2.5 3.9 2.4 3.9 5"/>'),
    gift: s('<rect x="4" y="11" width="16" height="9.2" rx="1.2"/><path d="M3 8.2h18v2.8H3z"/><path d="M12 8.2v12"/><path d="M12 8.2C12 5.6 10.4 4.1 8.7 4.7 7.4 5.2 7.6 7.1 9 7.7c1 .4 2 .5 3 .5Zm0 0c0-2.6 1.6-4.1 3.3-3.5 1.3.5 1.1 2.4-.3 3-1 .4-2 .5-3 .5Z"/>'),

    /* ===== UI ===== */
    search: s('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>'),
    /* favourites use a heart (دڵخواز ← دڵ) */
    'heart-line': s('<path d="M12 20.4C6.9 16.9 3.4 13.7 3.4 9.5 3.4 6.7 5.6 5 7.9 5c1.7 0 3.2 1 4.1 2.5C12.9 6 14.4 5 16.1 5c2.3 0 4.5 1.7 4.5 4.5 0 4.2-3.5 7.4-8.6 10.9Z"/>'),
    'heart-fill': f('<path d="M12 21C6.6 17.3 3 13.95 3 9.6 3 6.6 5.3 4.8 7.8 4.8c1.8 0 3.4 1 4.2 2.55C12.8 5.8 14.4 4.8 16.2 4.8 18.7 4.8 21 6.6 21 9.6c0 4.35-3.6 7.7-9 11.4Z"/>'),
    /* generic star fill kept for any future use */
    'star-fill': f('<path d="M12 2.8l2.74 5.55 6.12.89-4.43 4.32 1.05 6.09L12 16.66l-5.48 2.99 1.05-6.09L3.14 9.24l6.12-.89L12 2.8Z"/>'),
    copy: s('<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M5.5 15.5A2 2 0 0 1 4 13.5v-7a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2"/>'),
    share: s('<circle cx="6" cy="12" r="2.4"/><circle cx="17.5" cy="6" r="2.4"/><circle cx="17.5" cy="18" r="2.4"/><path d="M8.1 10.9 15.4 7.1M8.1 13.1l7.3 3.8"/>'),
    settings: s('<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9 5.3 5.3"/>'),
    sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M22 12h-2.5M4.5 12H2M19 5l-1.8 1.8M6.8 17.2 5 19M19 19l-1.8-1.8M6.8 6.8 5 5"/>'),
    moon: s('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'),
    back: s('<path d="M15 5l-7 7 7 7"/>'),
    close: s('<path d="M6 6l12 12M18 6 6 18"/>'),
    check: s('<path d="M5 12.5 10 17 19 7"/>'),
    library: s('<path d="M4 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v15H4V5Z"/><path d="M9 4h2a1 1 0 0 1 1 1v15H9V4Z"/><path d="m14.5 5.2 2-.5a1 1 0 0 1 1.2.7l3 12.6-3.9 1L13.8 6.4a1 1 0 0 1 .7-1.2Z"/>'),
    'text-size': s('<path d="M3 7V5h9v2M7.5 5v14M5.5 19h4"/><path d="M13 11V9.5h7V11M16.5 9.5V19M15 19h3"/>'),
    /* small branch/location marker for result path */
    pathmark: s('<path d="M7 4v7a4 4 0 0 0 4 4h6"/><path d="m14 12 3 3-3 3"/>'),
    chevron: s('<path d="M9 5l7 7-7 7"/>'),
    dot: f('<circle cx="12" cy="12" r="3"/>'),
  };

  window.GULZAR_ICONS = I;
  window.gicon = (name) => I[name] || I.hands;
})();
