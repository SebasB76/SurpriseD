/* Componente: Detalles de la cita perfecta */
import { useState, useEffect } from "react";
import Window from "./Window";

export default function DinnerDetails({ onClose }) {
  // Estado para animación de estrellas de calificación
  const [filledStars, setFilledStars] = useState(0);

  // Animación secuencial de estrellas al montar
  useEffect(() => {
    const timer = setInterval(() => {
      setFilledStars((prev) => {
        if (prev >= 5) {
          clearInterval(timer);
          return 5;
        }
        return prev + 1;
      });
    }, 300);
    return () => clearInterval(timer);
  }, []);

  return (
    <Window
      title="la_cita_perfecta.txt"
      onClose={onClose}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Título con flecha de regreso */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className="text-3xl cursor-pointer hover:scale-110 transition-transform"
          onClick={onClose}
        >
          🔙
        </span>
        <h2
          className="font-pixel text-xs sm:text-sm text-sunset-purple"
          style={{ textShadow: "2px 2px 0 rgba(107,47,160,0.2)" }}
        >
          ⭐ Reseña de una Cita Perfecta
        </h2>
      </div>

      <div className="space-y-5">
        {/* Tarjeta de detalles */}
        <div className="bg-gradient-to-br from-sunset-purple/10 to-sunset-pink/10 border-2 border-sunset-magenta/30 p-4 sm:p-5 space-y-4">
          {/* Fecha */}
          <DetailRow
            icon="📅"
            label="Fecha"
            value="14 de Febrero"
            sub="(Nuestro primer San Valentín juntos)"
          />

          {/* Lugar */}
          <DetailRow
            icon="📍"
            label="Lugar"
            value="Plaza Lagos - Vía Partenope"
          />

          {/* Hora */}
          <DetailRow icon="🕕" label="Hora" value="6:00 PM" />
        </div>

        {/* Reseña */}
        <div className="bg-white/80 border-2 border-sunset-magenta/20 p-4 sm:p-5">
          <h3 className="font-pixel text-[9px] text-sunset-purple mb-3">
            📝 Reseña anticipada:
          </h3>
          <p className="font-retro text-lg sm:text-xl text-gray-700 leading-relaxed italic">
            "El plan consiste en comer la mejor comida italiana, en el mejor
            lugar y con la mejor compañía posible (tú). Calificación anticipada:
            10/10."
          </p>

          {/* Estrellas de calificación */}
          <div className="flex items-center gap-1 mt-4">
            <span className="font-retro text-gray-500 mr-2">Calificación:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-2xl transition-all duration-300 ${
                  star <= filledStars
                    ? "text-sunset-gold scale-110"
                    : "text-gray-300 scale-100"
                }`}
                style={{
                  transitionDelay: `${star * 0.1}s`,
                  filter:
                    star <= filledStars
                      ? "drop-shadow(0 0 4px rgba(245,195,75,0.6))"
                      : "none",
                }}
              >
                ⭐
              </span>
            ))}
            <span className="font-pixel text-[8px] text-sunset-gold ml-2">
              {filledStars * 2}/10
            </span>
          </div>
        </div>

        {/* Botón de ubicación */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://maps.google.com/?q=Plaza+Lagos+Via+Partenope+Samborondon"
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn text-center text-[10px] flex-1 flex items-center justify-center gap-2"
          >
            📍 Ver Ubicación
          </a>
          <button
            onClick={onClose}
            className="pixel-btn text-[10px] flex-1"
            style={{ background: "#6b2fa0" }}
          >
            💕 ¡No puedo esperar!
          </button>
        </div>
      </div>
    </Window>
  );
}

/* Fila de detalle reutilizable */
function DetailRow({ icon, label, value, sub }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-2xl">{icon}</span>
      <div>
        <span className="font-pixel text-[8px] text-sunset-magenta block">
          {label}
        </span>
        <span className="font-retro text-lg text-gray-800">{value}</span>
        {sub && (
          <span className="font-retro text-sm text-sunset-pink block">{sub}</span>
        )}
      </div>
    </div>
  );
}
