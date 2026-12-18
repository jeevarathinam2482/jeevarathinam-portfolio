import React from 'react'

function Svg({ children, size = 20, strokeWidth = 1.7, className, ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function ArrowUpRight(props) {
  return (
    <Svg {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Svg>
  )
}

export function ArrowDown(props) {
  return (
    <Svg {...props}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </Svg>
  )
}

export function ArrowUp(props) {
  return (
    <Svg {...props}>
      <path d="M12 20V4M6 10l6-6 6 6" />
    </Svg>
  )
}

export function MenuIcon(props) {
  return (
    <Svg {...props} strokeWidth={1.8}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  )
}

export function CloseIcon(props) {
  return (
    <Svg {...props} strokeWidth={1.8}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Svg>
  )
}

export function ExpandIcon(props) {
  return (
    <Svg {...props}>
      <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M21 16v5h-5" />
    </Svg>
  )
}

export function CheckIcon(props) {
  return (
    <Svg {...props}>
      <path d="m4 12 5 5L20 6" />
    </Svg>
  )
}

export function CopyIcon(props) {
  return (
    <Svg {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </Svg>
  )
}

export function ExternalIcon(props) {
  return (
    <Svg {...props}>
      <path d="M14 4h6v6M20 4l-9 9M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
    </Svg>
  )
}

export function MailIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Svg>
  )
}

export function MapPinIcon(props) {
  return (
    <Svg {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </Svg>
  )
}

export function GraduationCapIcon(props) {
  return (
    <Svg {...props}>
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11.5V16c3 2.4 9 2.4 12 0v-4.5M22 9v6" />
    </Svg>
  )
}

export function CodeIcon(props) {
  return (
    <Svg {...props}>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </Svg>
  )
}

export function LayoutIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </Svg>
  )
}

export function WrenchIcon(props) {
  return (
    <Svg {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </Svg>
  )
}

export function SparklesIcon(props) {
  return (
    <Svg {...props}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </Svg>
  )
}

export function CompassIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </Svg>
  )
}

export function TargetIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </Svg>
  )
}

export function InfoIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.5v.5" />
    </Svg>
  )
}

export function SendIcon(props) {
  return (
    <Svg {...props}>
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
    </Svg>
  )
}

export function CameraIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </Svg>
  )
}

export function AnchorIcon(props) {
  return (
    <Svg {...props} strokeWidth={1.8}>
      <circle cx="12" cy="5" r="2.2" />
      <path d="M12 7.2V21M8 11h8M3 15c.5 4 4 7 9 7s8.5-3 9-7M3 15l-1 3 3.5-.5M21 15l1 3-3.5-.5" />
    </Svg>
  )
}

export function GitHubIcon({ size = 20, className, ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 20, className, ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  )
}

export function CompassMark({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.6" />
      <circle
        cx="24"
        cy="24"
        r="14.5"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="1.5 4"
        opacity="0.75"
      />
      <path d="M24 6 28.5 19.5 24 24 19.5 19.5Z" fill="var(--gold, #b8873b)" />
      <path d="M24 42 19.5 28.5 24 24 28.5 28.5Z" fill="currentColor" />
      <path d="M6 24 19.5 19.5 24 24 19.5 28.5Z" fill="currentColor" />
      <path d="M42 24 28.5 28.5 24 24 28.5 19.5Z" fill="var(--gold, #b8873b)" />
      <circle cx="24" cy="24" r="2.4" fill="var(--paper-light, #f8f1e1)" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function CompassRose({ className }) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const angle = (i * 5 * Math.PI) / 180
    const outer = 178
    const inner = i % 6 === 0 ? 162 : 170
    const x1 = 200 + Math.sin(angle) * inner
    const y1 = 200 - Math.cos(angle) * inner
    const x2 = 200 + Math.sin(angle) * outer
    const y2 = 200 - Math.cos(angle) * outer
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={i % 6 === 0 ? 1.4 : 0.7} />
  })

  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" aria-hidden="true" focusable="false">
      <circle cx="200" cy="200" r="188" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="200" cy="200" r="182" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="104" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 5" />
      {ticks}
      <g opacity="0.55">
        <path d="M200 200 262 138 224 176Z" fill="currentColor" />
        <path d="M200 200 262 262 224 224Z" fill="currentColor" />
        <path d="M200 200 138 262 176 224Z" fill="currentColor" />
        <path d="M200 200 138 138 176 176Z" fill="currentColor" />
      </g>
      <path d="M200 34 226 174 200 200 174 174Z" fill="currentColor" />
      <path d="M200 366 174 226 200 200 226 226Z" fill="currentColor" opacity="0.75" />
      <path d="M366 200 226 174 200 200 226 226Z" fill="currentColor" opacity="0.75" />
      <path d="M34 200 174 226 200 200 174 174Z" fill="currentColor" />
      <path d="M200 34 200 200 174 174Z" fill="var(--gold, #b8873b)" />
      <path d="M366 200 200 200 226 174Z" fill="var(--gold, #b8873b)" />
      <circle cx="200" cy="200" r="11" fill="var(--paper, #efe6d1)" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="200" cy="200" r="3.2" fill="currentColor" />
      <g
        fill="currentColor"
        fontFamily="'Goudy Bookletter 1911', Georgia, serif"
        fontSize="22"
        textAnchor="middle"
      >
        <text x="200" y="62">N</text>
        <text x="340" y="208">E</text>
        <text x="200" y="354">S</text>
        <text x="60" y="208">W</text>
      </g>
    </svg>
  )
}

export function BottleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 96" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M31 8h18v12l7 11v50a5 5 0 0 1-5 5H29a5 5 0 0 1-5-5V31l7-11V8Z"
        fill="rgba(226,189,120,.16)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="28" y="4" width="24" height="8" rx="3" fill="currentColor" opacity="0.85" />
      <path d="M24 34c4-3 8 3 12 0s8 3 12 0 8 3 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="30" y="44" width="24" height="28" rx="2.5" fill="var(--paper-light, #f8f1e1)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M35 52h14M35 58h14M35 64h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
      <path d="M27 80c3 4 8 4 11 2M61 21l4-6M66 27l7-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function Lighthouse({ className }) {
  return (
    <svg className={className} viewBox="0 0 260 330" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lh-beam" x1="130" y1="92" x2="0" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e2bd78" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e2bd78" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lh-beam-r" x1="130" y1="92" x2="260" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e2bd78" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e2bd78" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lh-tower" x1="100" y1="110" x2="170" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f8f1e1" />
          <stop offset="1" stopColor="#d8c7a5" />
        </linearGradient>
      </defs>

      <g className="lighthouse__beam">
        <path d="M124 84 2 34v68l122-26Z" fill="url(#lh-beam)" />
        <path d="M136 84 258 34v68l-122-26Z" fill="url(#lh-beam-r)" />
      </g>

      {/* island / rocks */}
      <path
        d="M34 286c24-18 44-14 62-22 20-9 48-10 68-1 18 8 36 4 62 21 8 6 4 16-8 18H44c-14-1-18-10-10-16Z"
        fill="#16384d"
        stroke="#e2bd78"
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
      <path
        d="M16 306c20-7 34 7 54 2s32-9 52-3 34 10 54 3 40 4 68-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M42 322c18-6 30 6 48 2s30-8 48-3 30 9 48 3 30 3 52-4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* tower */}
      <path
        d="M104 262 112 118h36l8 144H104Z"
        fill="url(#lh-tower)"
        stroke="#211c16"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M107 214h46l1 22h-49l2-22ZM110 158h40l1 20h-43l2-20Z" fill="#943e2d" opacity="0.9" />
      <path d="M124 118V98h12v20" stroke="#211c16" strokeWidth="2" fill="#0d2233" />

      {/* gallery + lantern */}
      <rect x="98" y="110" width="64" height="10" rx="3" fill="#0d2233" stroke="#e2bd78" strokeWidth="1.4" />
      <rect x="108" y="72" width="44" height="38" rx="3" fill="#0d2233" stroke="#e2bd78" strokeWidth="1.4" />
      <rect x="116" y="80" width="28" height="22" rx="2" fill="#e2bd78" className="lighthouse__light" />
      <path d="M108 72 130 48l22 24" fill="#943e2d" stroke="#211c16" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="130" cy="48" r="3" fill="#e2bd78" stroke="#211c16" strokeWidth="1.4" />
      <path d="M112 80v22M130 78v24M148 80v22" stroke="#0d2233" strokeWidth="2" />

      {/* door + windows */}
      <path d="M122 262v-24a8 8 0 0 1 16 0v24" fill="#0d2233" stroke="#211c16" strokeWidth="1.6" />
      <rect x="125" y="188" width="10" height="14" rx="5" fill="#0d2233" />
      <path d="M130 32v16M126 38h8" stroke="#e2bd78" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
