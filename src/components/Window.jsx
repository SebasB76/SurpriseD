/* Componente: Ventana retro reutilizable estilo Windows 95 */
export default function Window({ title, onClose, children, className = "" }) {
  return (
    <div className={`retro-window ${className}`}>
      {/* Barra de título */}
      <div className="retro-window-title">
        <span className="truncate">{title}</span>
        <div className="retro-window-controls">
          <span>_</span>
          <span>□</span>
          <span onClick={onClose} className="hover:bg-red-500 cursor-pointer">
            ×
          </span>
        </div>
      </div>

      {/* Barra de navegación simulada (tipo navegador) */}
      <div className="bg-gray-200 px-3 py-1 flex items-center gap-2 border-b-2 border-[#6b2fa0]/30">
        <span className="text-gray-500 text-sm">← →</span>
        <div className="flex-1 bg-white border border-gray-400 rounded-sm px-2 py-0.5 flex items-center gap-1">
          <span className="text-gray-400 text-xs">🔍</span>
          <span className="text-gray-400 font-retro text-sm truncate">
            C:\amor\{title}
          </span>
        </div>
      </div>

      {/* Contenido de la ventana */}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
