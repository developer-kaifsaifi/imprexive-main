
export default function InventoryLogo({ size = 42, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 150 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoBlue" x1="20" y1="40" x2="95" y2="115">
          <stop stopColor="#2939FF" />
          <stop offset="1" stopColor="#1748FF" />
        </linearGradient>

        <linearGradient id="logoPink" x1="75" y1="75" x2="140" y2="25">
          <stop stopColor="#F000A8" />
          <stop offset="1" stopColor="#FF174E" />
        </linearGradient>

        <linearGradient id="logoOrange" x1="20" y1="120" x2="90" y2="75">
          <stop stopColor="#FF9D00" />
          <stop offset="1" stopColor="#FF258E" />
        </linearGradient>

        <linearGradient id="logoPurple" x1="40" y1="40" x2="90" y2="85">
          <stop stopColor="#3138FF" />
          <stop offset="1" stopColor="#C000D9" />
        </linearGradient>
      </defs>

      {/* Top-left ribbon */}
      <path
        d="M22 40 L52 40 L90 78 L75 94 Z"
        fill="url(#logoPurple)"
      />

      {/* Bottom-left ribbon */}
      <path
        d="M19 119 L52 119 L91 78 L75 65 Z"
        fill="url(#logoOrange)"
      />

      {/* Top-right ribbon */}
      <path
        d="M75 75 L140 25 L92 84 L75 94 Z"
        fill="url(#logoPink)"
      />

      {/* Bottom-right ribbon */}
      <path
        d="M75 75 L92 84 L122 114 L91 114 Z"
        fill="url(#logoBlue)"
      />
    </svg>
  );
}
