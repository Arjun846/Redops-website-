export default function Logo({ width = 40, height = 40, className = '' }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 100" 
      width={width} 
      height={height} 
      className={className}
    >
      <path 
        d="M 50 5 L 10 20 L 10 55 C 10 75 30 90 50 95 C 70 90 90 75 90 55 L 90 20 Z" 
        fill="#D32F2F" 
      />
      <path 
        d="M 50 15 L 20 27 L 20 53 C 20 68 35 78 50 83 C 65 78 80 68 80 53 L 80 27 Z" 
        fill="#FFFFFF" 
      />
      <path 
        d="M 50 25 L 30 33 L 30 50 C 30 62 40 70 50 73 C 60 70 70 62 70 50 L 70 33 Z" 
        fill="#111111" 
      />
      <circle cx="50" cy="45" r="8" fill="#D32F2F" />
    </svg>
  );
}
