type LogoProps = {
  className?: string;
  /** Muestra el círculo rosado de fondo (como en el logo original). */
  withBackdrop?: boolean;
};

export default function Logo({ className = "h-9 w-9", withBackdrop = true }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      role="img"
      aria-label="Logo AgroClick"
    >
      {withBackdrop && (
        <circle cx="100" cy="120" r="92" fill="#E5ABBC" fillOpacity="0.25" />
      )}
      <path
        d="M100 222 C100 170 98 110 100 42"
        fill="none"
        stroke="#173D2B"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Hojas rellenas (derecha) */}
      <ellipse cx="122" cy="82" rx="23" ry="10" transform="rotate(-35 122 82)" fill="#173D2B" />
      <ellipse cx="122" cy="142" rx="23" ry="10" transform="rotate(-35 122 142)" fill="#173D2B" />
      {/* Hojas vacías (izquierda) */}
      <ellipse cx="78" cy="112" rx="23" ry="10" transform="rotate(35 78 112)" fill="none" stroke="#173D2B" strokeWidth="3" />
      <ellipse cx="78" cy="172" rx="23" ry="10" transform="rotate(35 78 172)" fill="none" stroke="#173D2B" strokeWidth="3" />
      {/* Capullo */}
      <circle cx="100" cy="34" r="10" fill="#E5ABBC" stroke="#173D2B" strokeWidth="3" />
    </svg>
  );
}
