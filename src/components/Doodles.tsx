import React from 'react';

// Cute 4-Point Sparkle Star Doodle
export const SparkleStar: React.FC<{
  className?: string;
  size?: number;
  color?: string;
}> = ({ className = '', size = 24, color = 'currentColor' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    <path
      d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"
      fill={color}
      stroke="#4B3A34"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Cute Graduation Cap
export const GraduationCapDoodle: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 48 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    {/* Shadow / Back cap */}
    <path
      d="M24 6L6 15L24 24L42 15L24 6Z"
      fill="#DCC6FF"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M13 20.5V31C13 36 17 39 24 39C31 39 35 36 35 31V20.5"
      fill="#FFF8F0"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Tassel */}
    <path
      d="M36 15V26.5C36 29 37.5 30 39 30"
      stroke="#FFB6C1"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="39" cy="32" r="3" fill="#FFB6C1" stroke="#4B3A34" strokeWidth="2.5" />
  </svg>
);

// Cute Makeup Brush
export const MakeupBrushDoodle: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 48 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    {/* Handle */}
    <path
      d="M12 36L30 18"
      stroke="#4B3A34"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M10 38C9 39 8 41 8 42C8 43 9 44 10 44C11 44 13 43 14 42L12 36Z"
      fill="#4B3A34"
    />
    {/* Ferrule (Metal part) */}
    <path
      d="M28 16L34 22L36 20L30 14L28 16Z"
      fill="#FFDAB9"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Bristles (Brush hair) */}
    <path
      d="M33 11C31 13 32 16 35 19C38 22 41 23 43 21C45 19 43 12 39 8C35 4 34.5 9 33 11Z"
      fill="#FFB6C1"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

// Cute Ribbon Bow Doodle
export const RibbonDoodle: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    {/* Left Loop */}
    <path
      d="M20 20C15 15 8 13 6 17C4 21 8 25 20 20Z"
      fill="#FFB6C1"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Right Loop */}
    <path
      d="M20 20C25 15 32 13 34 17C36 21 32 25 20 20Z"
      fill="#FFB6C1"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Left Ribbon Tail */}
    <path
      d="M18 22C15 27 10 32 11 34"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Right Ribbon Tail */}
    <path
      d="M22 22C25 27 30 32 29 34"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Center knot */}
    <rect
      x="17"
      y="17"
      width="6"
      height="6"
      rx="3"
      fill="#FFDAB9"
      stroke="#4B3A34"
      strokeWidth="3"
    />
  </svg>
);

// Cute Flower Doodle
export const FlowerDoodle: React.FC<{
  className?: string;
  size?: number;
  color?: string;
}> = ({ className = '', size = 32, color = '#FFDAB9' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    {/* Petals */}
    <circle cx="16" cy="10" r="5" fill={color} stroke="#4B3A34" strokeWidth="2.5" />
    <circle cx="22" cy="16" r="5" fill={color} stroke="#4B3A34" strokeWidth="2.5" />
    <circle cx="16" cy="22" r="5" fill={color} stroke="#4B3A34" strokeWidth="2.5" />
    <circle cx="10" cy="16" r="5" fill={color} stroke="#4B3A34" strokeWidth="2.5" />
    {/* Center */}
    <circle cx="16" cy="16" r="4.5" fill="#DCC6FF" stroke="#4B3A34" strokeWidth="2.5" />
  </svg>
);

// Cute Lipstick Doodle
export const LipstickDoodle: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    {/* Case base */}
    <rect
      x="13"
      y="18"
      width="10"
      height="14"
      rx="2"
      fill="#4B3A34"
      stroke="#4B3A34"
      strokeWidth="2.5"
    />
    {/* Case gold part */}
    <rect
      x="14.5"
      y="12"
      width="7"
      height="6"
      fill="#FFDAB9"
      stroke="#4B3A34"
      strokeWidth="2.5"
    />
    {/* Lipstick bullet */}
    <path
      d="M15 12C15 12 15 5 18 4C21 3 21 12 21 12H15Z"
      fill="#FFB6C1"
      stroke="#4B3A34"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

// Adorable Chibi Character Mascot
export const ChibiMascot: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 160 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className}`}
  >
    {/* Hair Back */}
    <path
      d="M40 70C25 80 20 105 30 115C35 110 38 95 40 90"
      stroke="#4B3A34"
      strokeWidth="4.5"
      fill="#4B3A34"
    />
    <path
      d="M120 70C135 80 140 105 130 115C125 110 122 95 120 90"
      stroke="#4B3A34"
      strokeWidth="4.5"
      fill="#4B3A34"
    />

    {/* Face */}
    <path
      d="M45 70C45 105 55 120 80 120C105 120 115 105 115 70C115 50 105 45 80 45C55 45 45 50 45 70Z"
      fill="#FFF8F0"
      stroke="#4B3A34"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />

    {/* Blush Cheeks */}
    <ellipse cx="58" cy="94" rx="10" ry="6" fill="#FFB6C1" fillOpacity="0.8" />
    <ellipse cx="102" cy="94" rx="10" ry="6" fill="#FFB6C1" fillOpacity="0.8" />

    {/* Sparkly Chibi Eyes */}
    {/* Left Eye */}
    <circle cx="62" cy="82" r="9" fill="#4B3A34" />
    <circle cx="59" cy="78" r="3.5" fill="white" />
    <circle cx="65" cy="85" r="1.5" fill="white" />
    <path d="M52 75C54 72 59 72 61 74" stroke="#4B3A34" strokeWidth="2.5" strokeLinecap="round" />

    {/* Right Eye */}
    <circle cx="98" cy="82" r="9" fill="#4B3A34" />
    <circle cx="95" cy="78" r="3.5" fill="white" />
    <circle cx="101" cy="85" r="1.5" fill="white" />
    <path d="M108 75C106 72 101 72 99 74" stroke="#4B3A34" strokeWidth="2.5" strokeLinecap="round" />

    {/* Sweet Smile */}
    <path
      d="M75 92C77 95 83 95 85 92"
      stroke="#4B3A34"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Hair Front Bangs */}
    <path
      d="M44 68C50 55 65 48 80 50C95 48 110 55 116 68C110 56 95 55 85 64C82 66 78 66 75 64C65 55 50 56 44 68Z"
      fill="#4B3A34"
      stroke="#4B3A34"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    
    {/* Cute Ribbon in Hair */}
    <g transform="translate(30, 40) rotate(-15)">
      <circle cx="10" cy="10" r="5" fill="#FFB6C1" stroke="#4B3A34" strokeWidth="2.5" />
      <path d="M10 10L3 3C1 5 1 15 3 17L10 10Z" fill="#DCC6FF" stroke="#4B3A34" strokeWidth="2.5" />
      <path d="M10 10L17 3C19 5 19 15 17 17L10 10Z" fill="#DCC6FF" stroke="#4B3A34" strokeWidth="2.5" />
    </g>

    {/* Tiny Graduation Cap perched sideways */}
    <g transform="translate(75, 12) rotate(10) scale(0.85)">
      <path d="M25 5L5 13L25 21L45 13L25 5Z" fill="#DCC6FF" stroke="#4B3A34" strokeWidth="3" />
      <path d="M12 17.5V23C12 26 18 28 25 28C32 28 38 26 38 23V17.5" fill="#FFF8F0" stroke="#4B3A34" strokeWidth="3" />
      <path d="M38 13.5V22C38 24 39 25 41 25" stroke="#FFB6C1" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="41" cy="26" r="2" fill="#FFB6C1" stroke="#4B3A34" strokeWidth="1.5" />
    </g>

    {/* Small neck & shoulders */}
    <path
      d="M74 120V126H86V120"
      stroke="#4B3A34"
      strokeWidth="4"
    />
    {/* Collar & Graduation Ribbon */}
    <path
      d="M60 126C65 142 95 142 100 126"
      fill="#FFB6C1"
      stroke="#4B3A34"
      strokeWidth="4.5"
    />
    <path
      d="M72 131L80 145L88 131"
      fill="#DCC6FF"
      stroke="#4B3A34"
      strokeWidth="3.5"
    />
  </svg>
);
