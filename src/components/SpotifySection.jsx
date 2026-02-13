/* Componente: Sección de Spotify con vinilo giratorio */
import Window from "./Window";

export default function SpotifySection({ onClose }) {
  return (
    <Window
      title="nuestra_playlist.mp3"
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
          className="font-pixel text-sm sm:text-base text-sunset-purple"
          style={{ textShadow: "2px 2px 0 rgba(107,47,160,0.2)" }}
        >
          Nuestra Playlist
        </h2>
      </div>

      <p className="font-retro text-xl text-center text-sunset-pink mb-6">
        🎵 Cuando escucho estas canciones pienso en ti, y en nuestro hermoso amor 🎵
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Vinilo giratorio */}
        <div className="relative flex-shrink-0">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 vinyl-spin shadow-2xl flex items-center justify-center">
            {/* Surcos del vinilo */}
            <div className="absolute inset-2 rounded-full border border-gray-700/50" />
            <div className="absolute inset-5 rounded-full border border-gray-700/30" />
            <div className="absolute inset-8 rounded-full border border-gray-700/40" />
            <div className="absolute inset-11 rounded-full border border-gray-700/30" />
            {/* Centro del vinilo */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-sunset-pink to-sunset-orange flex items-center justify-center z-10">
              <div className="w-3 h-3 rounded-full bg-white/80" />
            </div>
          </div>
          {/* Reflejo */}
          <div className="absolute top-2 left-6 w-8 h-2 bg-white/10 rounded-full rotate-45" />
        </div>

        {/* Reproductor simulado / Embed de Spotify */}
        <div className="flex-1 w-full">
          <div className="bg-gradient-to-br from-[#1a0a2e] to-[#3d1a6e] rounded-lg p-4 border border-sunset-magenta/30">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🎧</span>
              <div>
                <p className="font-pixel text-[8px] text-sunset-gold">
                  San Valentín
                </p>
                <p className="font-retro text-sunset-sky text-sm">
                  Nuestra Playlist Especial
                </p>
              </div>
            </div>

            {/* Lista de canciones simulada */}
            <div className="space-y-2 mb-4">
              {["My Love - Paul McCartney", "Nothing can change this love - Sam Cooke", "Something - The Beatles"].map(
                (song, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-white/70 font-retro text-sm hover:text-sunset-pink transition-colors cursor-pointer"
                  >
                    <span className="text-sunset-gold text-xs">{i + 1}.</span>
                    <span>♪ {song}</span>
                  </div>
                )
              )}
            </div>

            {/* Botón de Spotify */}
            <a
              href="https://open.spotify.com/playlist/65hY9JJjf63OTQ34l5gqWf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1DB954] hover:bg-[#1ed760] text-black font-pixel text-[8px] px-4 py-2 rounded-full transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
              </svg>
              Abrir en Spotify
            </a>
          </div>

          {/* Embed real de Spotify */}
          <div className="mt-3 rounded-lg overflow-hidden">
            <iframe
              src="https://open.spotify.com/embed/playlist/65hY9JJjf63OTQ34l5gqWf?utm_source=generator&theme=0"
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-lg"
              title="Nuestra Playlist"
            ></iframe>
          </div>
        </div>
      </div>
    </Window>
  );
}
