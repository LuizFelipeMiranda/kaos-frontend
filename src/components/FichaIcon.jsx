export function FichaIcon({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      {/* Sombra sólida Pop Art */}
      <circle cx="34" cy="35" r="26" fill="#000" />
      {/* Corpo dourado da ficha */}
      <circle cx="31" cy="31" r="26" fill="#f1c40f" stroke="#000" strokeWidth="4.5" />
      {/* Marcas de ficha de cassino/tabuleiro na borda */}
      <circle
        cx="31"
        cy="31"
        r="20.5"
        stroke="#fff"
        strokeWidth="3.5"
        strokeDasharray="7 6"
        opacity="0.9"
      />
      {/* Miolo interno */}
      <circle cx="31" cy="31" r="15.5" fill="#f39c12" stroke="#000" strokeWidth="3" />
      {/* Letra K central */}
      <text
        x="31"
        y="38"
        textAnchor="middle"
        fill="#fff"
        stroke="#000"
        strokeWidth="3.5"
        paintOrder="stroke fill"
        fontFamily="Fredoka, sans-serif"
        fontWeight="900"
        fontSize="21"
      >
        K
      </text>
    </svg>
  );
}