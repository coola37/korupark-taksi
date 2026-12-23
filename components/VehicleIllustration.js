/**
 * Araç tipine göre SVG çizim — gerçek fotoğraf gelene kadar yer tutucu.
 * @param {{ type: string }} props
 */
export default function VehicleIllustration({ type }) {
  // Minivan için ayrı silüet çizimi
  if (type === "minivan") {
    return (
      <svg
        viewBox="0 0 320 140"
        width="80%"
        style={{ maxWidth: 310 }}
        role="img"
        aria-label="Minivan taksi çizimi"
      >
        <ellipse cx="160" cy="126" rx="130" ry="6" fill="#0F1A2E" opacity=".12" />
        <path
          d="M18 100 C18 84 28 80 42 78 L66 72 C80 50 94 34 124 34 L246 34 C270 34 284 54 290 76 L304 82 C310 86 310 94 310 102 L310 110 C310 114 306 116 302 116 L26 116 C22 116 18 114 18 110 Z"
          fill="#F2B21B"
        />
        <path
          d="M88 70 C98 52 108 42 128 42 L150 42 L150 70 Z M158 42 L190 42 L190 70 L158 70 Z M198 42 L246 42 C262 42 272 56 278 70 L198 70 Z"
          fill="#27324A"
        />
        <rect x="136" y="24" width="40" height="11" rx="2" fill="#0F1A2E" />
        <text
          x="156"
          y="33"
          textAnchor="middle"
          fontSize="8"
          fontWeight="800"
          fill="#F2B21B"
          fontFamily="Plus Jakarta Sans,sans-serif"
        >
          TAKSİ
        </text>
        <path d="M150 42 V108 M190 42 V108" stroke="#C48F10" strokeWidth="2" />
        <rect x="20" y="90" width="6" height="10" fill="#D8392F" />
        <rect x="300" y="92" width="9" height="8" fill="#fff" />
        <circle cx="82" cy="116" r="20" fill="#0F1A2E" />
        <circle cx="82" cy="116" r="9" fill="#8C93A6" />
        <circle cx="248" cy="116" r="20" fill="#0F1A2E" />
        <circle cx="248" cy="116" r="9" fill="#8C93A6" />
      </svg>
    );
  }

  // Sedan / station için standart taksi çizimi
  return (
    <svg
      viewBox="0 0 320 140"
      width="80%"
      style={{ maxWidth: 310 }}
      role="img"
      aria-label="Taksi çizimi"
    >
      <ellipse cx="160" cy="126" rx="130" ry="6" fill="#0F1A2E" opacity=".12" />
      <path
        d="M24 96 C24 84 34 80 48 78 L82 72 C96 50 112 38 140 38 L196 38 C222 38 238 54 250 70 L282 76 C296 78 302 86 302 98 L302 108 C302 112 298 114 294 114 L26 114 C22 114 20 112 20 108 Z"
        fill="#F2B21B"
      />
      <path
        d="M98 70 C108 52 120 46 140 46 L168 46 L168 70 Z M176 46 L196 46 C212 46 224 58 232 70 L176 70 Z"
        fill="#27324A"
      />
      <rect x="148" y="28" width="40" height="11" rx="2" fill="#0F1A2E" />
      <text
        x="168"
        y="37"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        fill="#F2B21B"
        fontFamily="Plus Jakarta Sans,sans-serif"
      >
        TAKSİ
      </text>
      <path d="M172 46 V106" stroke="#C48F10" strokeWidth="2" />
      <rect x="22" y="88" width="6" height="10" fill="#D8392F" />
      <rect x="292" y="90" width="9" height="8" fill="#fff" />
      <circle cx="82" cy="114" r="20" fill="#0F1A2E" />
      <circle cx="82" cy="114" r="9" fill="#8C93A6" />
      <circle cx="240" cy="114" r="20" fill="#0F1A2E" />
      <circle cx="240" cy="114" r="9" fill="#8C93A6" />
    </svg>
  );
}
