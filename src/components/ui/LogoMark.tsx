/**
 * Фирменный знак: «пирамида» с точкой-вершиной (отсылка к нику).
 * Контур рисуется при загрузке, а точка пульсирует.
 */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`group-hover/logo:[&_.dot]:scale-150 ${className ?? ""}`}
    >
      <path
        d="M16 3.500 29 27.500H3Z"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        style={{ animation: "draw-line 1.6s var(--ease-in-out-quart) both" }}
      />
      <path d="M16 3.500V27.500" stroke="white" strokeOpacity="0.35" strokeWidth="1" pathLength={1} />
      <circle
        className="dot origin-center transition-transform duration-300"
        style={{ transformBox: "fill-box" }}
        cx="16"
        cy="19"
        r="2.200"
        fill="white"
      />
    </svg>
  );
}
