/* Componente: Fondo de atardecer pixelado con nubes animadas y destellos */
import { useEffect, useState } from "react";

// Genera posiciones aleatorias para destellos en el "suelo"
function generateSparkles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    bottom: Math.random() * 12,
    delay: Math.random() * 4,
    color: ["#f5c34b", "#c85a97", "#f09590", "#e8845c"][
      Math.floor(Math.random() * 4)
    ],
    size: 2 + Math.random() * 3,
  }));
}

export default function PixelBackground() {
  const [sparkles] = useState(() => generateSparkles(30));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Cielo degradado */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #1a0a2e 0%, #3d1a6e 25%, #6b2fa0 40%, #c85a97 55%, #e8845c 70%, #f5c34b 85%, #f09590 100%)",
        }}
      />

      {/* Nubes pixeladas */}
      <Cloud top="8%" size={120} opacity={0.35} speed="60s" delay="0s" />
      <Cloud top="14%" size={90} opacity={0.25} speed="50s" delay="-20s" />
      <Cloud top="22%" size={140} opacity={0.3} speed="70s" delay="-35s" />
      <Cloud top="18%" size={70} opacity={0.2} speed="45s" delay="-10s" />
      <Cloud top="30%" size={100} opacity={0.15} speed="55s" delay="-25s" />

      {/* Montañas pixeladas */}
      <Mountains />

      {/* Árboles / silueta de bosque */}
      <Forest />

      {/* Destellos en el suelo */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="ground-sparkle"
          style={{
            left: `${s.left}%`,
            bottom: `${s.bottom}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            background: s.color,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* Nube individual con movimiento continuo */
function Cloud({ top, size, opacity, speed, delay }) {
  return (
    <div
      className="absolute"
      style={{
        top,
        opacity,
        animation: `cloudMove ${speed} linear infinite`,
        animationDelay: delay,
      }}
    >
      {/* Nube hecha con bloques pixelados */}
      <svg width={size} height={size * 0.5} viewBox="0 0 120 60">
        <rect x="20" y="20" width="80" height="20" fill="rgba(255,200,180,0.6)" />
        <rect x="10" y="25" width="20" height="15" fill="rgba(255,200,180,0.5)" />
        <rect x="90" y="25" width="20" height="15" fill="rgba(255,200,180,0.5)" />
        <rect x="30" y="10" width="60" height="15" fill="rgba(255,200,180,0.4)" />
        <rect x="40" y="5" width="40" height="10" fill="rgba(255,200,180,0.3)" />
      </svg>
    </div>
  );
}

/* Montañas pixeladas en silueta */
function Mountains() {
  return (
    <svg
      className="absolute bottom-[12%] left-0 w-full"
      viewBox="0 0 800 200"
      preserveAspectRatio="none"
      style={{ height: "30%" }}
    >
      {/* Montaña trasera (más oscura) */}
      <polygon
        points="0,200 100,60 200,200"
        fill="#1a0a2e"
        opacity="0.6"
      />
      <polygon
        points="150,200 300,30 450,200"
        fill="#1a0a2e"
        opacity="0.5"
      />
      <polygon
        points="350,200 500,50 650,200"
        fill="#1a0a2e"
        opacity="0.6"
      />
      <polygon
        points="550,200 700,40 800,200"
        fill="#1a0a2e"
        opacity="0.5"
      />
      {/* Montaña frontal (más oscura) */}
      <polygon
        points="0,200 150,80 300,200"
        fill="#1a0a2e"
        opacity="0.8"
      />
      <polygon
        points="250,200 420,60 600,200"
        fill="#1a0a2e"
        opacity="0.7"
      />
      <polygon
        points="500,200 680,70 800,200"
        fill="#1a0a2e"
        opacity="0.8"
      />
    </svg>
  );
}

/* Silueta de bosque de pinos */
function Forest() {
  const trees = [];
  for (let i = 0; i < 60; i++) {
    const x = (i / 60) * 100;
    const h = 30 + Math.random() * 40;
    trees.push(
      <div
        key={i}
        className="absolute"
        style={{
          left: `${x}%`,
          bottom: "0%",
          width: "12px",
          height: `${h}px`,
          background: "#0d0520",
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
        }}
      />
    );
  }
  return <div className="absolute bottom-0 left-0 w-full h-[15%]">{trees}</div>;
}
