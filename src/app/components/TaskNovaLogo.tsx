interface TaskNovaLogoProps {
  className?: string;
  height?: number;
}

export default function TaskNovaLogo({ className = "", height = 32 }: TaskNovaLogoProps) {
  return (
    <svg
      height={height}
      viewBox="0 0 180 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="tGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      
      {/* Icon "t" with gradient */}
      <path
        d="M8 8h16v4H18v20h-4V12H8V8z"
        fill="url(#tGradient)"
      />
      
      {/* Text "tasknova" */}
      <g fill="#0F172A">
        {/* t */}
        <path d="M38 14h4v2h-4v10c0 1.1.9 2 2 2h2v2h-2c-2.2 0-4-1.8-4-4V16h-2v-2h2v-4h2v4z" />
        
        {/* a */}
        <path d="M50 22c0-3.3 2.7-6 6-6s6 2.7 6 6v8h-2v-2c-.9 1.2-2.3 2-4 2-2.2 0-4-1.8-4-4s1.8-4 4-4c1.7 0 3.1.8 4 2v-2c0-2.2-1.8-4-4-4s-4 1.8-4 4h-2zm6 6c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3z" />
        
        {/* s */}
        <path d="M68 18c-1.7 0-3 1.3-3 3h-2c0-2.8 2.2-5 5-5s5 2.2 5 5c0 2-1.2 3.7-3 4.5 1.8.8 3 2.5 3 4.5 0 2.8-2.2 5-5 5s-5-2.2-5-5h2c0 1.7 1.3 3 3 3s3-1.3 3-3c0-1.4-.9-2.6-2.2-2.9l-1.8-.5 1.8-.5c1.3-.3 2.2-1.5 2.2-2.9 0-1.7-1.3-3-3-3z" />
        
        {/* k */}
        <path d="M78 10h2v20h-2v-8l6 8h-2.5l-4.5-6 4.5-6H84l-6 8V10z" />
        
        {/* n */}
        <path d="M92 16h2v14h-2v-2c-.9 1.2-2.3 2-4 2-3.3 0-6-2.7-6-6v-8h2v8c0 2.2 1.8 4 4 4s4-1.8 4-4v-8z" />
        
        {/* o */}
        <path d="M104 16c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6 2.7-6 6-6zm0 10c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4z" />
        
        {/* v */}
        <path d="M118 16h2l-4 14h-2l-4-14h2l3 10.5 3-10.5z" />
        
        {/* a */}
        <path d="M126 22c0-3.3 2.7-6 6-6s6 2.7 6 6v8h-2v-2c-.9 1.2-2.3 2-4 2-2.2 0-4-1.8-4-4s1.8-4 4-4c1.7 0 3.1.8 4 2v-2c0-2.2-1.8-4-4-4s-4 1.8-4 4h-2zm6 6c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3z" />
      </g>
    </svg>
  );
}
