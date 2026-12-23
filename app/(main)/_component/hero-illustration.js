export default function HeroIllustration() {
  return (
    <div className="hero-art">
      <svg
        className="hero-art__svg"
        viewBox="0 0 640 500"
        role="img"
        aria-label="A glowing laptop with a purple and blue N logo, surrounded by floating code, image, and text cards"
        focusable="false"
      >
        <defs>
          <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#3b82f6" stopOpacity="0.18" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hero-glow-soft" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.38" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#191437" />
            <stop offset="1" stopColor="#0a0818" />
          </linearGradient>
          <linearGradient id="hero-screen-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.2" />
            <stop offset="0.5" stopColor="#3b82f6" stopOpacity="0.04" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="hero-logo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d8ccff" />
            <stop offset="0.5" stopColor="#8b8cf8" />
            <stop offset="1" stopColor="#60a5fa" />
          </linearGradient>
          <linearGradient id="hero-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#31285f" />
            <stop offset="1" stopColor="#15122c" />
          </linearGradient>
          <linearGradient id="hero-ring" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a78bfa" stopOpacity="0" />
            <stop offset="0.28" stopColor="#a78bfa" stopOpacity="0.8" />
            <stop offset="0.7" stopColor="#60a5fa" stopOpacity="0.8" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-card" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2a1e5c" stopOpacity="0.82" />
            <stop offset="1" stopColor="#11102c" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="hero-card-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c4b5fd" />
            <stop offset="1" stopColor="#60a5fa" />
          </linearGradient>
          <filter id="hero-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
          <filter id="hero-blur-small" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        <ellipse
          cx="350"
          cy="270"
          rx="255"
          ry="185"
          fill="url(#hero-glow)"
          filter="url(#hero-blur)"
        />
        <ellipse cx="500" cy="390" rx="140" ry="80" fill="url(#hero-glow-soft)" />
        <ellipse cx="160" cy="115" rx="130" ry="90" fill="url(#hero-glow-soft)" />

        <g fill="none">
          <ellipse
            cx="345"
            cy="270"
            rx="258"
            ry="98"
            transform="rotate(-14 345 270)"
            stroke="url(#hero-ring)"
            strokeWidth="1.6"
          />
          <ellipse
            cx="345"
            cy="270"
            rx="214"
            ry="76"
            transform="rotate(-14 345 270)"
            stroke="#8b5cf6"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="584" cy="214" r="4" fill="#a78bfa" />
          <circle cx="102" cy="232" r="3" fill="#60a5fa" />
          <circle cx="508" cy="398" r="2.5" fill="#c4b5fd" />
          <circle cx="160" cy="364" r="2" fill="#93c5fd" />
          <circle cx="446" cy="46" r="3" fill="#c4b5fd" opacity="0.8" />
          <circle cx="78" cy="116" r="2" fill="#a78bfa" opacity="0.7" />
          <circle cx="604" cy="312" r="2" fill="#93c5fd" opacity="0.7" />
        </g>

        <ellipse
          cx="360"
          cy="370"
          rx="220"
          ry="28"
          fill="#6d28d9"
          opacity="0.36"
          filter="url(#hero-blur)"
        />

        <g transform="rotate(-5 340 260)">
          <rect
            x="202"
            y="76"
            width="306"
            height="226"
            rx="24"
            fill="#6d28d9"
            opacity="0.3"
            filter="url(#hero-blur)"
          />

          <rect
            x="212"
            y="82"
            width="286"
            height="214"
            rx="20"
            fill="url(#hero-body)"
            stroke="url(#hero-card-line)"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <rect
            x="224"
            y="94"
            width="262"
            height="176"
            rx="11"
            fill="url(#hero-screen)"
          />
          <rect
            x="224"
            y="94"
            width="262"
            height="176"
            rx="11"
            fill="url(#hero-screen-shine)"
          />

          <g stroke="#8b5cf6" strokeOpacity="0.09" strokeWidth="1">
            <path d="M 224 130 H 486" />
            <path d="M 224 162 H 486" />
            <path d="M 224 194 H 486" />
            <path d="M 224 226 H 486" />
          </g>

          <circle cx="242" cy="112" r="3" fill="#f472b6" opacity="0.85" />
          <circle cx="254" cy="112" r="3" fill="#fbbf24" opacity="0.85" />
          <circle cx="266" cy="112" r="3" fill="#34d399" opacity="0.85" />

          <circle
            cx="355"
            cy="180"
            r="60"
            fill="#7c3aed"
            opacity="0.28"
            filter="url(#hero-blur-small)"
          />
          <path
            d="M 315 226 V 143 L 403 226 V 143"
            fill="none"
            stroke="url(#hero-logo)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <rect x="339" y="282" width="32" height="4" rx="2" fill="#8b5cf6" opacity="0.45" />

          <path
            d="M 206 298 H 504 Q 513 298 518 305 L 554 340 Q 561 348 549 348 H 169 Q 157 348 164 340 L 200 305 Q 205 298 206 298 Z"
            fill="url(#hero-body)"
            stroke="url(#hero-card-line)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M 216 306 H 494 Q 500 306 504 310 L 530 334 Q 534 339 527 339 H 191 Q 184 339 188 334 L 208 310 Q 211 306 216 306 Z"
            fill="#0c0a1c"
            opacity="0.78"
          />

          <g stroke="#8b5cf6" strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round">
            <path d="M 224 313 H 488" />
            <path d="M 215 321 H 498" />
            <path d="M 207 329 H 505" />
          </g>
          <g stroke="#c4b5fd" strokeOpacity="0.18" strokeWidth="1" strokeLinecap="round">
            <path d="M 240 309 V 335" />
            <path d="M 275 309 V 335" />
            <path d="M 310 309 V 335" />
            <path d="M 380 309 V 335" />
            <path d="M 415 309 V 335" />
            <path d="M 450 309 V 335" />
          </g>
          <rect x="322" y="332" width="62" height="10" rx="4" fill="#8b5cf6" opacity="0.2" />

          <path
            d="M 169 345 H 549"
            stroke="url(#hero-logo)"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M 190 357 H 528"
            stroke="#05040f"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>

        <g className="hero-float">
          <g transform="translate(98 70)">
            <rect
              x="0"
              y="0"
              width="92"
              height="92"
              rx="22"
              fill="url(#hero-card)"
              stroke="url(#hero-card-line)"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <rect
              x="6"
              y="6"
              width="80"
              height="80"
              rx="17"
              fill="none"
              stroke="#c4b5fd"
              strokeOpacity="0.1"
            />
            <g
              fill="none"
              stroke="#f1ecff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M 34 34 L 22 46 L 34 58" />
              <path d="M 58 34 L 70 46 L 58 58" />
              <path d="M 52 29 L 40 63" />
            </g>
          </g>
        </g>

        <g className="hero-float hero-float--slow">
          <g transform="translate(58 168)">
            <rect
              x="0"
              y="0"
              width="86"
              height="86"
              rx="20"
              fill="url(#hero-card)"
              stroke="url(#hero-card-line)"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />
            <g
              fill="none"
              stroke="#dcd4ff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="22" y="27" width="42" height="32" rx="7" />
              <circle cx="33" cy="38" r="3.5" fill="#dcd4ff" stroke="none" />
              <path d="M 24 55 L 37 43 L 45 50 L 53 40 L 63 52" />
            </g>
          </g>
        </g>

        <g className="hero-float hero-float--slower">
          <g transform="translate(508 96)">
            <rect
              x="0"
              y="0"
              width="78"
              height="76"
              rx="18"
              fill="url(#hero-card)"
              stroke="url(#hero-card-line)"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />
            <g strokeLinecap="round">
              <circle cx="22" cy="25" r="3.5" fill="#c4b5fd" />
              <path d="M 33 25 H 56" stroke="#e6dfff" strokeWidth="3.5" />
              <circle cx="22" cy="39" r="3.5" fill="#818cf8" />
              <path d="M 33 39 H 50" stroke="#cfc6ff" strokeWidth="3.5" />
              <circle cx="22" cy="53" r="3.5" fill="#60a5fa" />
              <path d="M 33 53 H 58" stroke="#c7d9ff" strokeWidth="3.5" />
            </g>
          </g>
        </g>

        <g className="hero-float hero-float--slow">
          <g transform="translate(532 204)">
            <rect
              x="0"
              y="0"
              width="86"
              height="100"
              rx="20"
              fill="url(#hero-card)"
              stroke="url(#hero-card-line)"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />
            <g strokeLinecap="round">
              <path d="M 22 30 H 56" stroke="#e9e3ff" strokeWidth="4" />
              <path d="M 22 46 H 66" stroke="#cfc6ff" strokeWidth="4" />
              <path d="M 22 62 H 48" stroke="#b7b0ff" strokeWidth="4" />
              <path d="M 22 78 H 60" stroke="#9db8ff" strokeWidth="4" />
            </g>
          </g>
        </g>

        <g className="hero-float hero-float--slower">
          <g transform="translate(462 44)">
            <rect
              x="0"
              y="0"
              width="52"
              height="26"
              rx="13"
              fill="url(#hero-card)"
              stroke="url(#hero-card-line)"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <circle cx="16" cy="13" r="3.5" fill="#c4b5fd" />
            <path d="M 26 13 H 40" stroke="#e6dfff" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}
