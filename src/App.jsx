/* App principal: controla la transición entre la Intro y el Escritorio */
import { useState } from "react";
import PixelBackground from "./components/PixelBackground";
import IntroScreen from "./components/IntroScreen";
import DesktopOS from "./components/DesktopOS";

// Pantallas de la aplicación
const SCREENS = {
  INTRO: "intro",
  DESKTOP: "desktop",
};

function App() {
  // Estado global: qué pantalla se muestra
  const [screen, setScreen] = useState(SCREENS.INTRO);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fondo animado siempre visible */}
      <PixelBackground />

      {/* Pantalla activa */}
      {screen === SCREENS.INTRO && (
        <IntroScreen onStart={() => setScreen(SCREENS.DESKTOP)} />
      )}
      {screen === SCREENS.DESKTOP && <DesktopOS />}
    </div>
  );
}

export default App;
