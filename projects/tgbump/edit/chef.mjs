// Petya in a chef's hat — SVG group in head coords (head centre 0,0, r 74). mood: "smug" | "wink" | "grin"
export const chef = (mood = "smug") => {
  const I = "#1E1418", S = 'stroke="#1E1418" stroke-linecap="round" stroke-linejoin="round"';
  const eyes = mood === "grin"
    ? `<path d="M-42 -2 Q-28 -16 -14 -2 M14 -2 Q28 -16 42 -2" ${S} stroke-width="7" fill="none"/>`
    : `<path d="M-42 -6 Q-28 2 -14 -6" ${S} stroke-width="7" fill="none"/><path d="M-36 -3 A8 8 0 0 0 -20 -3 Z" fill="${I}"/>` +
      (mood === "wink" ? `<path d="M14 -2 Q28 -16 42 -2" ${S} stroke-width="7" fill="none"/>` : `<path d="M14 -6 Q28 2 42 -6" ${S} stroke-width="7" fill="none"/><path d="M20 -3 A8 8 0 0 0 36 -3 Z" fill="${I}"/>`);
  const mouth = mood === "smug" ? `<path d="M-20 30 Q6 44 30 22" ${S} stroke-width="8" fill="none"/>`
    : `<path d="M-28 20 Q2 58 34 18 Z" fill="${I}" ${S} stroke-width="6"/><path d="M-14 36 Q4 48 20 34 Q6 30 -14 36 Z" fill="#E86A7A"/>`;
  return `
  <circle cx="0" cy="0" r="74" fill="#F5D3A8" stroke="${I}" stroke-width="8"/>
  <path d="M-60 -50 L-48 -36 L-38 -50 L-26 -36 L-14 -50 L-2 -36 L10 -50 L22 -36 L34 -50 L46 -36 L60 -50 L58 -62 L-58 -62 Z" fill="#D8642A" ${S} stroke-width="6"/>
  <path d="M-46 -26 L-14 -18 M14 -20 L46 -30" ${S} stroke-width="8"/>
  ${eyes}${mouth}
  <circle cx="-48" cy="18" r="11" fill="#F2A0A0" opacity="0.55"/><circle cx="50" cy="16" r="11" fill="#F2A0A0" opacity="0.55"/>
  <g>
    <path d="M-56 -66 C-100 -70 -96 -136 -50 -128 C-48 -178 30 -184 40 -134 C92 -146 104 -72 56 -66 Z" fill="#FFFFFF" ${S} stroke-width="8"/>
    <path d="M-24 -132 C-22 -110 -20 -96 -18 -74 M18 -136 C16 -112 16 -96 16 -74" ${S} stroke-width="5" fill="none" opacity="0.35"/>
    <rect x="-60" y="-80" width="120" height="30" rx="8" fill="#FFFFFF" ${S} stroke-width="8"/>
  </g>`;
};
