/* Componente: Icono de carpeta pixelado */
export default function Folder({ label, onClick, delay = 0 }) {
  return (
    <div
      className="pixel-folder flex flex-col items-center gap-1 p-2 animate-fade-in"
      style={{ animationDelay: `${delay}s` }}
      onClick={onClick}
    >
      {/* Carpeta SVG pixelada */}
      <svg width="56" height="48" viewBox="0 0 56 48" className="drop-shadow-md">
        {/* Pestaña de la carpeta */}
        <rect x="4" y="4" width="20" height="8" fill="#e8d44d" />
        <rect x="4" y="4" width="20" height="2" fill="#f5d76e" />
        {/* Cuerpo de la carpeta */}
        <rect x="2" y="12" width="52" height="32" fill="#e8d44d" />
        <rect x="2" y="12" width="52" height="4" fill="#f5d76e" />
        {/* Borde inferior (sombra) */}
        <rect x="4" y="40" width="50" height="4" fill="#c4a820" />
        <rect x="50" y="14" width="4" height="28" fill="#c4a820" />
        {/* Corazón decorativo en la carpeta */}
        <text x="28" y="32" textAnchor="middle" fontSize="14" fill="#c85a97">
          ♥
        </text>
      </svg>
      <span className="font-pixel text-[8px] text-white text-center leading-tight max-w-[70px]">
        {label}
      </span>
    </div>
  );
}
