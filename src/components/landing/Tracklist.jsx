import { useRef, useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

const TRACKS = [
  { id: 1, title: "Трек №1 — Настрой перед лайвом", duration: "02:48", src: "/audio/track1.mp3" },
  { id: 2, title: "Трек №2 — Ночной город", duration: "03:14", src: "/audio/track2.mp3" },
  { id: 3, title: "Трек №3 — Вход в бар", duration: "02:56", src: "/audio/track3.mp3" },
];

export default function Tracklist() {
  const audioRef = useRef(null);
  const [playingId, setPlayingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const toggleTrack = (track) => {
    setErrorMsg("");
    const audio = audioRef.current;
    if (!audio) return;

    if (playingId === track.id) {
      audio.pause();
      setPlayingId(null);
      return;
    }

    audio.src = track.src;
    audio
      .play()
      .then(() => setPlayingId(track.id))
      .catch(() => {
        setPlayingId(null);
        setErrorMsg("MP3 треки еще не закинуты в public/audio — положи файлы и плеер заработает.");
      });
  };

  return (
    <section id="tracks" className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-4">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#FF5500] uppercase">
            Разогрев
          </span>
          <h2 className="mt-1 text-2xl font-black tracking-tight uppercase sm:text-3xl">
            Треки перед концертом
          </h2>
        </div>
        <Volume2 className="h-5 w-5 text-neutral-400" />
      </div>

      <audio ref={audioRef} onEnded={() => setPlayingId(null)} />

      {errorMsg && (
        <div className="mb-4 rounded border border-[#FF5500]/40 bg-[#FF5500]/10 px-4 py-2.5 text-xs text-orange-200">
          {errorMsg}
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="aspect-square overflow-hidden rounded-lg border border-white/10 bg-neutral-900">
            <img
              src="/images/band.jpg"
              alt="Сыграем Завтра"
              className="h-full w-full object-cover grayscale contrast-125"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 md:col-span-7">
          {TRACKS.map((track, index) => {
            const isPlaying = playingId === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => toggleTrack(track)}
                className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3.5 text-left transition ${
                  isPlaying
                    ? "border-[#00E676] bg-[#00E676]/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      isPlaying
                        ? "bg-[#00E676] text-[#0D0E10]"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </span>
                  <div>
                    <div className="text-xs text-neutral-500">0{index + 1}</div>
                    <div className="text-sm font-bold text-white">{track.title}</div>
                  </div>
                </div>
                <span className="font-mono text-xs text-neutral-400">{track.duration}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
