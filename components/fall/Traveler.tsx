// The suit is separate from the plate so the linework stays sharp as the
// figure tumbles. The long axis of the viewBox is the tidal stretch axis.
export default function Traveler() {
  return (
    <svg viewBox="0 0 128 164" fill="#faf3df" stroke="#12110e" strokeWidth="3"
      strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <defs>
        <pattern id="seams" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path strokeWidth="1.4" d="M1 0v4" />
        </pattern>
        <linearGradient id="visor" x2=".4" y2="1">
          <stop stopColor="#fff2ac" />
          <stop offset=".24" stopColor="#e6ac45" />
          <stop offset=".48" stopColor="#885019" />
          <stop offset=".52" stopColor="#211507" />
          <stop offset="1" stopColor="#080704" />
        </linearGradient>
      </defs>
      <rect x="32" y="43" width="49" height="56" rx="8" fill="#c7beaa"/>
      <path d="M36 51h9v38h-9z" fill="url(#seams)"/>
      {/* Far arm and mitten */}
      <path d="M50 53Q40 49 35 60L24 77 12 73 8 84Q29 103 36 91L52 74Z"/>
      <path d="M15 75 9 68Q3 65 4 73L3 78 9 85Z"/>
      <path d="m17 76-5 10m10-8-5 11m10-12 6 3m-8 1 8 4m-3-16 8 5m-5-9 7 4" fill="none" strokeWidth="2"/>
      {/* Bent legs, bellows and boot soles */}
      <path d="M48 88Q34 93 29 109L23 130 40 136 50 116 69 103 76 124 79 145 97 144 98 117Q94 96 80 87Z"/>
      <path d="M25 124Q15 121 10 130L9 136 35 145 42 132Z M78 139 78 156Q103 162 112 155Q113 146 96 141Z"/>
      <path fill="#181610" d="M10 132 37 141 35 146 9 137ZM78 153Q95 157 111 152L111 157Q93 162 78 157Z"/>
      <path d="M42 96 56 109 46 119 35 136 31 133 38 111ZM74 101 83 115 86 141 79 140 75 121 66 107Z" fill="url(#seams)" stroke="none"/>
      <path fill="none" strokeWidth="2" d="m33 104 12 7m-15-3 12 7m-14-2 13 7m-14-2 8 4m41-7 16-5m-15 10 19-5m-18 9 12-3m-11 8 15-2m-15 7 17-2m-9 11 7 4m3-4 5 4m-79-21-3 5m9-4-3 6"/>
      {/* Chest unit and articulated sleeve */}
      <path d="M44 50Q63 39 85 51L90 71 84 94Q64 103 42 92L44 78 40 66Z"/>
      <path d="M43 64 53 73 54 91 44 89ZM80 64 87 67 84 93 76 94Z" fill="url(#seams)" stroke="none"/>
      <path d="M44 85Q64 92 85 86L85 94Q65 100 42 93Z"/>
      <rect x="53" y="60" width="24" height="20" rx="3"/>
      <path d="M57 65h16v5H57z" fill="#141310"/>
      <path d="M59 75h1m5 0h1m5 0h1M55 89v6m5-5v6m16-7v6"/>
      <path d="M81 55Q88 44 99 53L106 44 119 50Q113 70 103 73L86 71Z"/>
      <path d="M105 45 106 34Q109 30 112 37L119 27Q124 24 124 34L120 45 116 51Z"/>
      <path strokeWidth="2" fill="none" d="m105 45 13 6m-15-2 13 7m-16-4 8 8m-11-6 5 8m-9-9-6 14m10-10-5 11m8-1 7 1"/>
      <path d="M78 79C111 90 99 111 86 101" fill="none" strokeWidth="7"/>
      <path d="M78 79C111 90 99 111 86 101" fill="none" strokeWidth="2" stroke="#e4d8bf"/>
      {/* Collar, helmet shell, gold-coated faceplate */}
      <ellipse cx="63" cy="52" rx="23" ry="7" />
      <circle cx="62" cy="30" r="25"/>
      <path fill="url(#seams)" stroke="none" d="M40 22Q42 47 74 50Q39 61 40 22Z"/>
      <rect x="35" y="24" width="8" height="15" rx="3"/>
      <path d="M50 20Q62 11 79 18Q90 27 80 41Q69 49 52 41Q44 34 50 20Z" fill="url(#visor)" strokeWidth="4"/>
      <path d="M53 28Q53 21 64 20M69 20h2" stroke="#fff9e7" fill="none"/>
      <path d="M47 14Q58 4 73 11M47 42l6 5" strokeWidth="1.5" fill="none"/>
    </svg>
  );
}
