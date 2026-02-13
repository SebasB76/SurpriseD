/* Componente: Galería de fotos con grid estilo retro */
import Window from "./Window";

// Fotos reales de la carpeta picsrecuerdos
const PHOTOS = [
  { id: 1, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.42.jpeg", alt: "Nosotros" },
  { id: 2, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.43.jpeg", alt: "Juntos" },
  { id: 3, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.44 (1).jpeg", alt: "Momentos" },
  { id: 4, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.44 (2).jpeg", alt: "Risas" },
  { id: 5, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.44 (3).jpeg", alt: "Felicidad" },
  { id: 6, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.44.jpeg", alt: "Amor" },
  { id: 7, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.43.45.jpeg", alt: "Selfie" },
  { id: 8, src: "/picsrecuerdos/WhatsApp Image 2026-02-12 at 21.54.24.jpeg", alt: "Recuerdo" },
];

export default function PhotoGrid({ onClose }) {
  return (
    <Window title="recuerdos.exe" onClose={onClose} className="w-full max-w-2xl mx-auto">
      {/* Título con flecha de regreso */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className="text-3xl cursor-pointer hover:scale-110 transition-transform"
          onClick={onClose}
        >
          🔙
        </span>
        <h2
          className="font-pixel text-sm sm:text-base text-sunset-purple"
          style={{ textShadow: "2px 2px 0 rgba(107,47,160,0.2)" }}
        >
          Nuestros Recuerdos
        </h2>
      </div>

      {/* Texto descriptivo */}
      <p className="font-retro text-xl text-center text-sunset-pink mb-4 animate-fade-in">
        ✨ Me encantan todos nuestros planes, porque en ellos estás tú ✨
      </p>

      {/* Grid de fotos */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {PHOTOS.map((photo, i) => (
          <div
            key={photo.id}
            className="aspect-square bg-gradient-to-br from-sunset-purple/20 to-sunset-pink/20 border-2 border-sunset-magenta/40 overflow-hidden hover:scale-105 hover:border-sunset-pink transition-all cursor-pointer animate-fade-in group"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </Window>
  );
}
