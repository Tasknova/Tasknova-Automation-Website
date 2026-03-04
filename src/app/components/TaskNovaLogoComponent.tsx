interface TaskNovaLogoProps {
  height?: number;
  className?: string;
}

export default function TaskNovaLogoComponent({ height = 32, className = "" }: TaskNovaLogoProps) {
  return (
    <svg
      height={height}
      viewBox="0 0 200 45"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: 'auto' }}
    >
      <defs>
        {/* Gradient for the "t" icon */}
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#22D3EE', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2563EB', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      {/* Gradient "t" icon - rounded modern design */}
      <g>
        {/* Vertical stroke of t */}
        <rect x="4" y="8" width="6" height="28" rx="3" fill="url(#logoGradient)" />
        {/* Horizontal stroke of t */}
        <rect x="2" y="8" width="16" height="6" rx="3" fill="url(#logoGradient)" />
      </g>
      
      {/* "tasknova" text in navy */}
      <g fill="#0F172A" fontFamily="Inter, system-ui, sans-serif" fontWeight="600">
        <text x="28" y="28" fontSize="20" letterSpacing="-0.5">tasknova</text>
      </g>
    </svg>
  );
}
