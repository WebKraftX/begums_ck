import React from 'react';

export default function RoyalCrown({
  size = 16,
  className = '',
  outlined = false,
  glow = true,
  hoverTilt = false,
  style = {},
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={outlined ? 'none' : 'currentColor'}
      stroke={outlined ? 'currentColor' : 'none'}
      strokeWidth={outlined ? '1.3' : undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${hoverTilt ? 'royal-crown-tilt' : ''} ${className}`}
      style={{
        filter: glow ? 'drop-shadow(0 0 6px rgba(201,162,75,0.42))' : undefined,
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Three-pointed Mughal/Nizami Royal Crown with jewel tips and base band */}
      <path d="M3 17.5L2 8.5L7.5 12.5L12 5L16.5 12.5L22 8.5L21 17.5H3Z" />
      <rect x="3.5" y="19" width="17" height="2" rx="1" />
      <circle cx="2" cy="7.2" r="1.1" />
      <circle cx="12" cy="3.6" r="1.3" />
      <circle cx="22" cy="7.2" r="1.1" />
    </svg>
  );
}
