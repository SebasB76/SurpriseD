/* Componente: Pantalla de bienvenida (Intro) */
import { useState } from "react";

export default function IntroScreen({ onStart }) {
  const [leaving, setLeaving] = useState(false);

  // Al hacer clic, inicia animación de salida y luego cambia de pantalla
  const handleClick = () => {
    setLeaving(true);
    setTimeout(onStart, 800);
  };

  return (
    <div
      className={`relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center transition-opacity duration-700 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Título principal */}
      <div className="animate-slide-up mb-6">
        <h1
          className="font-pixel text-white text-lg sm:text-2xl md:text-3xl leading-relaxed drop-shadow-lg"
          style={{ textShadow: "3px 3px 0 #6b2fa0, 0 0 20px rgba(200,90,151,0.5)" }}
        >
          Para mi San Valentín,
        </h1>
        <h1
          className="font-pixel text-white text-lg sm:text-2xl md:text-3xl leading-relaxed drop-shadow-lg mt-2"
          style={{ textShadow: "3px 3px 0 #6b2fa0, 0 0 20px rgba(200,90,151,0.5)" }}
        >
          por siempre, mi Dani
          <span className="inline-block animate-pulse-heart ml-2">💖</span>
        </h1>
      </div>

      {/* Subtexto */}
      <p
        className="font-retro text-sunset-sky text-xl sm:text-2xl mt-4 mb-10 opacity-80 animate-fade-in"
        style={{ animationDelay: "0.4s" }}
      >
        Ábrelo con cuidado. Es para ti.
      </p>

      {/* Botón de entrada */}
      <div className="animate-fade-in" style={{ animationDelay: "0.8s" }}>
        <button onClick={handleClick} className="pixel-btn flex items-center gap-3">
          <span className="animate-pulse-heart">💕</span>
          Abrir
          <span className="animate-pulse-heart">💕</span>
        </button>
      </div>

      {/* Decoración: flores pixeladas en la parte inferior */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 opacity-60">
        {["🌸", "✨", "🌺", "✨", "🌸"].map((emoji, i) => (
          <span
            key={i}
            className="text-2xl animate-float"
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            {emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
