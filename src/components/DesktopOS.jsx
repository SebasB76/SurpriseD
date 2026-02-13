/* Componente: Escritorio principal estilo OS retro – "Nuestro Amor OS v1.0" */
import { useState } from "react";
import Window from "./Window";
import Folder from "./Folder";
import PhotoGrid from "./PhotoGrid";
import SpotifySection from "./SpotifySection";
import DinnerDetails from "./DinnerDetails";

// Pantallas posibles dentro del escritorio
const VIEWS = {
  DESKTOP: "desktop",
  PHOTOS: "photos",
  PLAYLIST: "playlist",
  DINNER: "dinner",
};

export default function DesktopOS() {
  // Estado: qué vista/carpeta está abierta
  const [currentView, setCurrentView] = useState(VIEWS.DESKTOP);

  // Volver al escritorio principal
  const goBack = () => setCurrentView(VIEWS.DESKTOP);

  return (
    <div className="relative z-10 min-h-screen p-3 sm:p-6 screen-enter">
      {/* Barra superior del OS */}
      <div className="flex items-center justify-between mb-4 px-2">
        <span className="font-pixel text-[8px] sm:text-[10px] text-white/80">
          💖 Nuestro Amor OS v1.0
        </span>
        <span className="font-retro text-sm text-white/60">
          12 de Febrero, 2026
        </span>
      </div>

      {/* Vista del escritorio con ventana + carpetas */}
      {currentView === VIEWS.DESKTOP && (
        <div className="flex flex-col md:flex-row gap-4 sm:gap-6 animate-fade-in">
          {/* Ventana de bienvenida (lado izquierdo en desktop) */}
          <div className="flex-1 order-2 md:order-1">
            <Window title="bienvenida.txt" onClose={() => {}}>
              <div className="space-y-4">
                <p className="font-retro text-xl sm:text-2xl text-gray-700 leading-relaxed">
                  Esto es para ti.
                </p>
                <p className="font-retro text-xl sm:text-2xl text-gray-700 leading-relaxed">
                  Para mi princesita hermosa,
                </p>
                <p className="font-retro text-xl sm:text-2xl text-gray-700 leading-relaxed">
                  la que me alegra los días y la vida entera.
                </p>
                <p className="font-retro text-xl sm:text-2xl text-gray-700 leading-relaxed">
                  Cerca o lejos,
                </p>
                <p className="font-retro text-xl sm:text-2xl text-gray-700 leading-relaxed">
                  eres el lugar donde mi corazón se siente más seguro.
                </p>
                <p className="font-retro text-xl sm:text-2xl text-gray-700 leading-relaxed">
                  Todo es mejor si es contigo.
                </p>
              </div>
              <p className="font-retro text-sunset-pink text-sm mt-4 opacity-60">
                El amor se despliega...
              </p>
            </Window>
          </div>

          {/* Panel de carpetas (lado derecho en desktop) */}
          <div className="order-1 md:order-2 flex flex-col items-center gap-2">
            <h3 className="font-pixel text-[9px] text-sunset-gold mb-2">
              Archivos Sorpresa
            </h3>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-5 max-w-md">
              <Folder
                label="Recuerdos"
                onClick={() => setCurrentView(VIEWS.PHOTOS)}
                delay={0.1}
              />
              <Folder
                label="Nuestra Playlist"
                onClick={() => setCurrentView(VIEWS.PLAYLIST)}
                delay={0.2}
              />
              <Folder
                label="La Cita Perfecta"
                onClick={() => setCurrentView(VIEWS.DINNER)}
                delay={0.3}
              />
            </div>

            {/* Scroll hint */}
            <div className="flex flex-col items-center gap-1 mt-4 opacity-50">
              <span className="text-white/50 font-retro text-sm">
                Haz clic en una carpeta
              </span>
              <div className="flex gap-2">
                <span className="animate-float text-xl" style={{ animationDelay: "0s" }}>
                  ⬆
                </span>
                <span className="animate-float text-xl" style={{ animationDelay: "0.3s" }}>
                  ⬇
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contenido de cada carpeta */}
      {currentView === VIEWS.PHOTOS && <PhotoGrid onClose={goBack} />}
      {currentView === VIEWS.PLAYLIST && <SpotifySection onClose={goBack} />}
      {currentView === VIEWS.DINNER && <DinnerDetails onClose={goBack} />}
    </div>
  );
}
