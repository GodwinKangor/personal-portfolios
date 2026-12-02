// The DA hero: a retro studio desk. A CRT shows a spinning low-poly
// wireframe, the lamp sways, the plant breathes. Pure SVG + CSS animation.
export const StudioScene = () => (
  <svg className="da-scene" viewBox="0 0 480 420" role="img"
    aria-label="Illustration of a retro studio desk: a CRT monitor showing a spinning wireframe model, a desk lamp, a plant, and a keyboard.">
    <defs>
      <pattern id="da-scan" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="2" fill="#ffffff0d" />
      </pattern>
      <clipPath id="da-screen-clip">
        <rect x="170" y="150" width="160" height="118" rx="18" />
      </clipPath>
    </defs>

    {/* sparkles */}
    <g className="da-scene__sparkles" fill="#2b1a12">
      <path d="M60 70 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" />
      <path d="M420 120 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
      <path d="M390 40 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
    </g>

    {/* lamp */}
    <g className="da-scene__lamp">
      <polygon points="112,128 168,98 236,232 150,250" fill="#f8d27b" opacity=".45" />
      <ellipse cx="70" cy="334" rx="34" ry="8" fill="#2b1a12" />
      <path d="M70 330 L92 228 L132 150" fill="none" stroke="#2b1a12" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="92" cy="228" r="7" fill="#e0452b" stroke="#2b1a12" strokeWidth="3" />
      <g className="da-scene__lamp-head">
        <path d="M108 118 L164 94 L172 132 L120 150 Z" fill="#e0452b" stroke="#2b1a12" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="132" cy="150" r="6" fill="#2b1a12" />
      </g>
    </g>

    {/* monitor */}
    <g className="da-scene__monitor">
      <path d="M210 300 L290 300 L304 334 L196 334 Z" fill="#d9c39a" stroke="#2b1a12" strokeWidth="3" strokeLinejoin="round" />
      <rect x="150" y="130" width="200" height="174" rx="22" fill="#efe0bd" stroke="#2b1a12" strokeWidth="3" />
      <rect x="170" y="150" width="160" height="118" rx="18" fill="#1f3d3a" stroke="#2b1a12" strokeWidth="3" />
      <g clipPath="url(#da-screen-clip)">
        <g className="da-scene__model" stroke="#9ff0c9" strokeWidth="1.6" fill="none" strokeLinejoin="round">
          <polygon points="250,172 282,190 282,226 250,244 218,226 218,190" />
          <path d="M250 172 L250 208 L282 226 M250 208 L218 226 M218 190 L250 208 L282 190" />
          <path d="M250 172 L218 226 M250 172 L282 226 M218 190 L250 244 M282 190 L250 244" strokeOpacity=".45" />
        </g>
        <rect x="170" y="150" width="160" height="118" fill="url(#da-scan)" />
      </g>
      <text x="182" y="260" className="da-scene__term">render_01.mb<tspan className="da-scene__cursor">▌</tspan></text>
      <circle cx="320" cy="286" r="5" fill="#e0452b" stroke="#2b1a12" strokeWidth="2" />
      <rect x="180" y="284" width="40" height="6" rx="3" fill="#2b1a12" opacity=".35" />
      {/* sticky note */}
      <g transform="rotate(8 334 140)">
        <rect x="314" y="118" width="46" height="42" fill="#f2b33d" stroke="#2b1a12" strokeWidth="2.5" />
        <text x="320" y="137" className="da-scene__note">RIG</text>
        <text x="320" y="151" className="da-scene__note">ME!</text>
      </g>
    </g>

    {/* plant */}
    <g className="da-scene__plant">
      <g className="da-scene__leaves" fill="#2f7f78" stroke="#2b1a12" strokeWidth="2.5">
        <path d="M410 270 C380 240 384 206 400 190 C414 214 418 244 410 270 Z" />
        <path d="M412 270 C432 236 458 228 470 232 C462 256 440 270 412 270 Z" />
        <path d="M408 270 C386 262 366 250 360 228 C384 226 402 244 408 270 Z" />
        <path d="M412 270 C416 236 432 206 446 198 C450 224 436 252 412 270 Z" />
      </g>
      <path d="M380 268 L444 268 L436 334 L388 334 Z" fill="#e0452b" stroke="#2b1a12" strokeWidth="3" strokeLinejoin="round" />
      <rect x="374" y="262" width="76" height="14" rx="3" fill="#c7381f" stroke="#2b1a12" strokeWidth="3" />
    </g>

    {/* desk + keyboard */}
    <rect x="10" y="334" width="460" height="18" rx="4" fill="#b8642a" stroke="#2b1a12" strokeWidth="3" />
    <rect x="36" y="352" width="14" height="60" fill="#8f4a1d" stroke="#2b1a12" strokeWidth="3" />
    <rect x="430" y="352" width="14" height="60" fill="#8f4a1d" stroke="#2b1a12" strokeWidth="3" />
    <path d="M176 322 L324 322 L332 334 L168 334 Z" fill="#efe0bd" stroke="#2b1a12" strokeWidth="3" strokeLinejoin="round" />
    <path d="M186 327 H314" stroke="#2b1a12" strokeWidth="2" strokeDasharray="6 4" />
  </svg>
);
