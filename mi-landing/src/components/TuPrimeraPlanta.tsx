"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";

const GREEN = "#173D2B";
const PINK = "#E5ABBC";
const CREAM = "#F8F3EA";

type NeglectKey = "semilla" | "abono" | "seco" | "exceso" | "sombra";

type NeglectInfo = {
  key: NeglectKey;
  tab: string;
  title: string;
  body: string;
  effects: string[];
};

type Step = {
  id: number;
  tab: string;
  title: string;
  instruction: string;
  action: string;
  learn: {
    title: string;
    body: string;
    points?: { label: string; text: string }[];
  };
  neglect: NeglectInfo[];
};

const SEEDS = ["Albahaca", "Girasol", "Tomate cherry"];

const STAGE_LABELS = [
  "Maceta vacía",
  "Semilla plantada",
  "Brote joven",
  "Planta en crecimiento",
  "¡Floración completa!",
];

const STEPS: Step[] = [
  {
    id: 1,
    tab: "Semilla",
    title: "Plantar la semilla",
    instruction:
      "Elige la semilla que quieras cultivar y colócala en la maceta, apenas cubierta de sustrato.",
    action: "Plantar semilla",
    learn: {
      title: "Todo empieza con un embrión",
      body: "Dentro de cada semilla hay una planta en miniatura y una reserva de energía. Al enterrarla a poca profundidad, entre dos y tres veces su tamaño, queda protegida y en contacto con la humedad que necesita para despertar.",
    },
    neglect: [
      {
        key: "semilla",
        tab: "Sin semilla",
        title: "Sin semilla, no hay planta",
        body: "Una maceta con sustrato solo es tierra: sin embrión no hay nada que pueda germinar.",
        effects: [
          "La maceta permanece vacía por más cuidados que reciba.",
          "Una semilla dejada sobre la superficie puede secarse o ser llevada por el viento y las aves.",
          "Si se entierra demasiado hondo, no logra alcanzar la superficie.",
        ],
      },
    ],
  },
  {
    id: 2,
    tab: "Abono",
    title: "Aplicar abono o sustrato",
    instruction:
      "Mezcla un poco de abono con el sustrato para alimentar a la planta desde sus primeras hojas.",
    action: "Aplicar abono",
    learn: {
      title: "Los nutrientes son su alimento",
      body: "El abono aporta los tres macronutrientes que toda planta necesita en grandes cantidades. Al aplicarlo, la plántula brota con raíces más firmes y hojas de un verde intenso.",
      points: [
        { label: "Nitrógeno (N)", text: "Impulsa las hojas y el crecimiento verde." },
        { label: "Fósforo (P)", text: "Fortalece las raíces y favorece la floración." },
        { label: "Potasio (K)", text: "Da resistencia frente a enfermedades, sequía y frío." },
      ],
    },
    neglect: [
      {
        key: "abono",
        tab: "Sin abono",
        title: "Sin nutrientes, la planta se debilita",
        body: "En un suelo pobre la plántula sobrevive, pero no prospera: gasta sus reservas y se queda corta de recursos.",
        effects: [
          "Crecimiento lento: el tallo se mantiene fino y bajo.",
          "Hojas amarillas o pálidas por falta de nitrógeno.",
          "Raíces débiles que absorben poca agua y quedan expuestas a plagas.",
        ],
      },
    ],
  },
  {
    id: 3,
    tab: "Riego",
    title: "Regar con medida",
    instruction:
      "Riega despacio hasta que la tierra quede húmeda, sin encharcarla. Un buen truco: toca el sustrato y comprueba que esté húmedo a dos centímetros de profundidad.",
    action: "Regar la planta",
    learn: {
      title: "El agua lo mueve todo",
      body: "El agua disuelve los nutrientes del suelo y los lleva hasta las hojas, mantiene firmes los tejidos y es materia prima de la fotosíntesis. La clave es la medida: humedad constante, nunca un charco.",
      points: [
        { label: "Transporte", text: "Lleva los nutrientes desde la raíz hasta las hojas." },
        { label: "Firmeza", text: "Mantiene erguidos los tallos y turgentes las hojas." },
      ],
    },
    neglect: [
      {
        key: "seco",
        tab: "Falta de agua",
        title: "Sin agua, la planta se marchita",
        body: "Si el sustrato se seca por completo, las células pierden presión y la planta ya no puede sostenerse.",
        effects: [
          "Hojas y tallo caídos: la planta se ve marchita.",
          "Tierra agrietada que se separa de las paredes de la maceta.",
          "Si la sequía se prolonga, las hojas se secan y no se recuperan.",
        ],
      },
      {
        key: "exceso",
        tab: "Exceso de agua",
        title: "Demasiada agua también daña",
        body: "Un sustrato encharcado deja sin aire a las raíces, que necesitan oxígeno para respirar.",
        effects: [
          "Pudrición de raíz: se vuelven blandas y oscuras.",
          "Hojas caídas y con manchas, aunque la tierra esté mojada.",
          "Aparecen hongos y moscas del sustrato.",
        ],
      },
    ],
  },
  {
    id: 4,
    tab: "Sol",
    title: "Darle luz solar: el solcito",
    instruction:
      "Coloca la maceta junto a una ventana luminosa o al aire libre, con varias horas de luz al día.",
    action: "Activar el solcito ☀️",
    learn: {
      title: "La luz se convierte en alimento",
      body: "En la fotosíntesis, las hojas usan la luz del sol, el agua y el dióxido de carbono para fabricar azúcares y liberar oxígeno. Con esa energía la planta crece, se fortalece y puede florecer.",
      points: [
        { label: "Luz", text: "Es la fuente de energía de la planta." },
        { label: "Clorofila", text: "El pigmento verde que capta la luz en las hojas." },
      ],
    },
    neglect: [
      {
        key: "sombra",
        tab: "Sombra total",
        title: "Sin luz, la planta se estira",
        body: "En la oscuridad la planta gasta sus reservas intentando alcanzar la luz y no puede producir su propio alimento.",
        effects: [
          "Tallos largos, finos y débiles que se inclinan buscando luz.",
          "Hojas pequeñas y pálidas.",
          "Sin flores: el capullo nunca llega a abrirse.",
        ],
      },
    ],
  },
];

/* ───────────────────────── Ilustración ───────────────────────── */

const round = (n: number) => Math.round(n * 100) / 100;

function Leaf({
  sx,
  sy,
  angle,
  size = 1,
  ghost = false,
  opacity = 1,
  spots = false,
}: {
  sx: number;
  sy: number;
  angle: number;
  size?: number;
  ghost?: boolean;
  opacity?: number;
  spots?: boolean;
}) {
  const rx = 15 * size;
  const ry = 6.5 * size;
  const rad = (angle * Math.PI) / 180;
  const cx = round(sx + Math.cos(rad) * rx);
  const cy = round(sy + Math.sin(rad) * rx);
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        transform={`rotate(${angle} ${cx} ${cy})`}
        fill={ghost ? "none" : GREEN}
        fillOpacity={opacity}
        stroke={GREEN}
        strokeOpacity={ghost ? 0.5 : 1}
        strokeWidth={1.5}
        strokeDasharray={ghost ? "3 3" : undefined}
      />
      {spots && <circle cx={cx} cy={cy} r={1.8} fill={CREAM} />}
    </g>
  );
}

function Stem({
  d,
  width = 4,
  opacity = 1,
  dashed = false,
}: {
  d: string;
  width?: number;
  opacity?: number;
  dashed?: boolean;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={GREEN}
      strokeWidth={width}
      strokeOpacity={opacity}
      strokeLinecap="round"
      strokeDasharray={dashed ? "4 4" : undefined}
    />
  );
}

function Plant({
  stage,
  neglect,
}: {
  stage: number;
  neglect: NeglectKey | null;
}) {
  const fertilized = neglect
    ? neglect === "seco" || neglect === "exceso" || neglect === "sombra"
    : stage >= 2;
  const moist = neglect === "sombra" || (!neglect && stage >= 3);
  const dry = neglect === "seco";
  const sunny = !neglect && stage >= 4;
  const soilOpacity = dry ? 0.3 : moist ? 0.8 : 0.55;

  let plant: ReactNode = null;

  if (neglect === "semilla") {
    plant = (
      <>
        <Stem d="M100 164 V120" width={3} opacity={0.3} dashed />
        <Leaf sx={100} sy={140} angle={-35} size={0.8} ghost />
        <Leaf sx={100} sy={140} angle={215} size={0.8} ghost />
      </>
    );
  } else if (neglect === "abono") {
    plant = (
      <>
        <Stem d="M100 164 Q101 152 108 144" width={2.5} opacity={0.6} />
        <Leaf sx={108} sy={144} angle={-25} size={0.5} ghost />
        <Leaf sx={108} sy={146} angle={200} size={0.5} ghost />
      </>
    );
  } else if (neglect === "seco") {
    plant = (
      <>
        <Stem d="M100 164 V126 Q100 106 120 112" width={3.5} opacity={0.8} />
        <Leaf sx={100} sy={150} angle={75} size={0.9} opacity={0.45} />
        <Leaf sx={100} sy={150} angle={105} size={0.9} opacity={0.45} />
        <Leaf sx={120} sy={112} angle={100} size={0.8} opacity={0.45} />
      </>
    );
  } else if (neglect === "exceso") {
    plant = (
      <>
        <Stem d="M100 164 V128" width={3.5} opacity={0.8} />
        <Leaf sx={100} sy={146} angle={60} size={0.9} opacity={0.55} spots />
        <Leaf sx={100} sy={146} angle={120} size={0.9} opacity={0.55} spots />
        <Leaf sx={100} sy={130} angle={25} size={0.7} opacity={0.55} spots />
      </>
    );
  } else if (neglect === "sombra") {
    plant = (
      <>
        <Stem d="M100 164 C100 140 92 112 70 84" width={3} />
        <Leaf sx={98} sy={140} angle={-30} size={0.55} opacity={0.5} />
        <Leaf sx={93} sy={118} angle={200} size={0.55} opacity={0.5} />
        <Leaf sx={82} sy={98} angle={-40} size={0.5} opacity={0.5} />
        <circle
          cx={70}
          cy={82}
          r={4}
          fill="none"
          stroke={GREEN}
          strokeDasharray="2 2"
        />
      </>
    );
  } else if (stage === 1) {
    plant = (
      <ellipse
        cx={100}
        cy={160}
        rx={5}
        ry={3.5}
        fill={PINK}
        stroke={GREEN}
        strokeWidth={1.5}
      />
    );
  } else if (stage === 2) {
    plant = (
      <>
        <Stem d="M100 164 V130" />
        <Leaf sx={100} sy={140} angle={-35} size={0.8} />
        <Leaf sx={100} sy={140} angle={215} size={0.8} />
      </>
    );
  } else if (stage === 3) {
    plant = (
      <>
        <Stem d="M100 164 V98" />
        <Leaf sx={100} sy={150} angle={-30} />
        <Leaf sx={100} sy={150} angle={210} />
        <Leaf sx={100} sy={128} angle={-40} size={0.95} />
        <Leaf sx={100} sy={128} angle={220} size={0.95} />
        <Leaf sx={100} sy={106} angle={-55} size={0.75} />
        <Leaf sx={100} sy={106} angle={235} size={0.75} />
        <circle cx={100} cy={95} r={5} fill={GREEN} />
      </>
    );
  } else if (stage >= 4) {
    plant = (
      <>
        <Stem d="M100 164 V70" />
        <Leaf sx={100} sy={152} angle={-30} />
        <Leaf sx={100} sy={152} angle={210} />
        <Leaf sx={100} sy={132} angle={-40} size={0.95} />
        <Leaf sx={100} sy={132} angle={220} size={0.95} />
        <Leaf sx={100} sy={112} angle={-45} size={0.85} />
        <Leaf sx={100} sy={112} angle={225} size={0.85} />
        <Leaf sx={100} sy={92} angle={-55} size={0.7} />
        <Leaf sx={100} sy={92} angle={235} size={0.7} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <ellipse
            key={i}
            cx={100}
            cy={50}
            rx={5.5}
            ry={10}
            transform={`rotate(${i * 45} 100 62)`}
            fill={PINK}
            stroke={GREEN}
            strokeWidth={1.2}
          />
        ))}
        <circle cx={100} cy={62} r={6} fill={CREAM} stroke={GREEN} strokeWidth={1.5} />
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 200 240"
      className="mx-auto h-auto w-full max-w-[320px]"
      role="img"
      aria-label="Ilustración de tu planta en su maceta"
    >
      <circle cx={100} cy={120} r={88} fill={PINK} fillOpacity={0.16} />

      {sunny && (
        <g>
          <circle cx={160} cy={40} r={13} fill={PINK} stroke={GREEN} strokeWidth={1.5} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={i}
              x1={160}
              y1={18}
              x2={160}
              y2={11}
              transform={`rotate(${i * 45} 160 40)`}
              stroke={GREEN}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}

      {neglect === "sombra" && (
        <circle
          cx={36}
          cy={36}
          r={12}
          fill="none"
          stroke={GREEN}
          strokeOpacity={0.4}
          strokeDasharray="3 3"
        />
      )}

      {/* Maceta */}
      <ellipse cx={100} cy={235} rx={40} ry={4} fill={GREEN} fillOpacity={0.12} />
      <path
        d="M64 176 H136 L128 226 Q127.5 231 122 231 H78 Q72.5 231 72 226 Z"
        fill={GREEN}
      />
      <rect x={54} y={164} width={92} height={16} rx={4} fill={GREEN} />
      <ellipse
        cx={100}
        cy={164}
        rx={40}
        ry={6}
        fill={GREEN}
        fillOpacity={soilOpacity}
        stroke={GREEN}
        strokeWidth={1}
      />

      {/* Gránulos de abono */}
      {fertilized &&
        [
          [84, 163],
          [96, 166],
          [110, 163],
          [121, 165],
          [90, 160],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.8} fill={PINK} />
        ))}

      {/* Grietas por sequía */}
      {dry && (
        <g
          fill="none"
          stroke={CREAM}
          strokeOpacity={0.8}
          strokeWidth={1.2}
          strokeLinecap="round"
        >
          <path d="M72 164 l6 3 l-2 3" />
          <path d="M118 165 l7 -3 l3 3" />
        </g>
      )}

      {/* Charco por exceso de agua */}
      {neglect === "exceso" && (
        <g>
          <ellipse
            cx={100}
            cy={165}
            rx={46}
            ry={7}
            fill={PINK}
            fillOpacity={0.6}
            stroke={GREEN}
            strokeOpacity={0.3}
          />
          <ellipse
            cx={100}
            cy={165}
            rx={30}
            ry={4}
            fill="none"
            stroke={GREEN}
            strokeOpacity={0.3}
          />
        </g>
      )}

      {plant}
    </svg>
  );
}

/* ───────────────────────── Componente ───────────────────────── */

export default function TuPrimeraPlanta() {
  const [stage, setStage] = useState(0);
  const [selected, setSelected] = useState(1);
  const [seed, setSeed] = useState<string>(SEEDS[0]);
  const [neglectKey, setNeglectKey] = useState<NeglectKey | null>(null);

  const step = STEPS[selected - 1];
  const activeNeglect = step.neglect.find((n) => n.key === neglectKey) ?? null;
  const isCurrent = selected === stage + 1;
  const isDone = stage >= selected;

  const selectStep = (id: number) => {
    if (id <= stage + 1) {
      setSelected(id);
      setNeglectKey(null);
    }
  };

  const doAction = () => {
    if (!isCurrent) return;
    setStage(selected);
    setNeglectKey(null);
  };

  const goNext = () => {
    if (selected < 4) {
      setSelected(selected + 1);
      setNeglectKey(null);
    }
  };

  const toggleNeglect = () =>
    setNeglectKey(neglectKey ? null : step.neglect[0].key);

  const reset = () => {
    setStage(0);
    setSelected(1);
    setNeglectKey(null);
    setSeed(SEEDS[0]);
  };

  const caption = activeNeglect
    ? `Simulación: ${activeNeglect.tab.toLowerCase()}`
    : stage >= 1
      ? `${seed} · ${STAGE_LABELS[stage]}`
      : STAGE_LABELS[0];

  /* ───────────────────────── Audio ambiental ───────────────────────── */
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = async () => {
    try {
      let audio = audioRef.current;
      if (!audio) {
        audio = new Audio("/audio/pvz-music.mp3");
        audio.preload = "metadata";
        audio.onerror = () => {
          // El archivo de audio aún no está disponible: fallo silencioso, no romper la página
        };
        audio.onended = () => setIsPlaying(false);
        audioRef.current = audio;
      }
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch {
      // Navegador bloqueó la reproducción o el archivo no existe: fallo silencioso
    }
  };

  return (
    <section
      id="tu-primera-planta"
      className="scroll-mt-20 border-y border-[#173D2B]/10 bg-white/40 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
            Aprende cultivando
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#173D2B] sm:text-4xl">
            Tu Primera Planta: Guía viva de cultivo
          </h2>
          <p className="mt-4 leading-relaxed text-[#173D2B]/75">
            Sin prisa y sin puntaje. Cuida una planta desde cero, paso a paso, y
            experimenta qué ocurre cuando se descuida cada elemento. Equivocarse
            aquí no cuesta nada.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
          {/* Ilustración */}
          <div className="rounded-3xl border border-[#173D2B]/15 bg-[#F8F3EA] p-8">
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] ${
                  activeNeglect
                    ? "bg-[#E5ABBC] text-[#173D2B]"
                    : "border border-[#173D2B]/20 text-[#173D2B]/70"
                }`}
              >
                {activeNeglect ? "Simulación de descuido" : "Tu maceta"}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#173D2B]/60">
                  {stage} de 4 pasos
                </span>
              <button
                type="button"
                onClick={toggleAudio}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide transition all ${isPlaying ? "bg-[#173D2B] border-[#173D2B] text-[#F8F3EA] hover:bg-[#173D2B]/90 active:scale-95" : "border-[#173D2B]/30 text-[#173D2B] hover:bg-[#173D2B] hover:text-[#F8F3EA] active:scale-95"}`}
              >
                {isPlaying ? (
                  <>
                    <svg className="h-3 w-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 6h4v12h-4z" />
                      <path d="M18 6h4v12h-4z" />
                    </svg>
                    Pausar
                  </>
                ) : (
                  <>
                    <svg className="h-3 w-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 5v14l11.5-7z" />
                    </svg>
                    Reproducir
                  </>
                )}
              </button>
              </div>
            </div>

            <div className="mt-6" aria-live="polite">
              <Plant stage={stage} neglect={neglectKey} />
            </div>

            <p className="mt-4 text-center font-serif text-lg text-[#173D2B]">
              {caption}
            </p>

            <div className="mt-6 grid grid-cols-4 gap-2" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-colors duration-500 ${
                    i < stage ? "bg-[#E5ABBC]" : "bg-[#173D2B]/10"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Panel de pasos */}
          <div className="text-[#173D2B]">
            <ol className="grid grid-cols-4 gap-2">
              {STEPS.map((s) => {
                const done = stage >= s.id;
                const locked = s.id > stage + 1;
                const active = s.id === selected;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => selectStep(s.id)}
                      disabled={locked}
                      aria-current={active ? "step" : undefined}
                      className={`flex w-full flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-xs transition ${
                        active
                          ? "border-[#173D2B] bg-[#E5ABBC]"
                          : "border-[#173D2B]/15 bg-[#F8F3EA] hover:border-[#173D2B]/50"
                      } ${locked ? "cursor-not-allowed opacity-40" : ""}`}
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold ${
                          done
                            ? "border-[#173D2B] bg-[#173D2B] text-[#F8F3EA]"
                            : "border-[#173D2B]/40"
                        }`}
                      >
                        {done ? (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12l4 4 10-10" />
                          </svg>
                        ) : (
                          s.id
                        )}
                      </span>
                      <span className="tracking-wide">{s.tab}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 rounded-3xl border border-[#173D2B]/15 bg-[#F8F3EA] p-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#173D2B]/60">
                Paso {step.id} de 4
              </p>
              <h3 className="mt-2 font-serif text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#173D2B]/75">
                {step.instruction}
              </p>

              {step.id === 1 && (
                <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Elige tu semilla">
                  {SEEDS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeed(s)}
                      disabled={stage >= 1}
                      aria-pressed={seed === s}
                      className={`rounded-full border px-4 py-1.5 text-sm transition ${
                        seed === s
                          ? "border-[#173D2B] bg-[#E5ABBC]"
                          : "border-[#173D2B]/20 hover:border-[#173D2B]"
                      } ${stage >= 1 ? "cursor-default opacity-70" : ""}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {isCurrent && (
                  <button
                    type="button"
                    onClick={doAction}
                    className="rounded-full bg-[#173D2B] px-6 py-2.5 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90 active:scale-95"
                  >
                    {step.action}
                  </button>
                )}
                {isDone && (
                  <span className="rounded-full bg-[#E5ABBC] px-3 py-1 text-xs font-medium">
                    Paso completado
                  </span>
                )}
                {isDone && isCurrent === false && selected === stage && selected < 4 && (
                  <button
                    type="button"
                    onClick={goNext}
                    className="rounded-full bg-[#173D2B] px-6 py-2.5 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90 active:scale-95"
                  >
                    Continuar al paso {selected + 1} →
                  </button>
                )}
              </div>

              {/* Ficha educativa */}
              {isDone && (
                <div className="mt-6 rounded-2xl border border-[#173D2B]/10 border-l-4 border-l-[#E5ABBC] bg-white/60 p-5">
                  <h4 className="font-serif text-lg">{step.learn.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#173D2B]/80">
                    {step.learn.body}
                  </p>
                  {step.learn.points && (
                    <ul className="mt-4 space-y-2">
                      {step.learn.points.map((p) => (
                        <li key={p.label} className="flex items-start gap-3 text-sm">
                          <span className="mt-0.5 shrink-0 rounded-full bg-[#E5ABBC] px-2.5 py-0.5 text-[11px] font-medium">
                            {p.label}
                          </span>
                          <span className="text-[#173D2B]/80">{p.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Simulación de descuido */}
              <div className="mt-6 border-t border-[#173D2B]/10 pt-5">
                <button
                  type="button"
                  onClick={toggleNeglect}
                  aria-pressed={neglectKey !== null}
                  className={`flex w-full items-center justify-between rounded-full border px-5 py-2.5 text-sm tracking-wide transition ${
                    neglectKey
                      ? "border-[#173D2B] bg-[#173D2B] text-[#F8F3EA]"
                      : "border-[#173D2B]/30 hover:border-[#173D2B]"
                  }`}
                >
                  <span>¿Qué pasa si omito este paso?</span>
                  <span aria-hidden="true">{neglectKey ? "−" : "+"}</span>
                </button>

                {activeNeglect && (
                  <div className="mt-4">
                    {step.neglect.length > 1 && (
                      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Tipo de descuido">
                        {step.neglect.map((n) => (
                          <button
                            key={n.key}
                            type="button"
                            onClick={() => setNeglectKey(n.key)}
                            aria-pressed={neglectKey === n.key}
                            className={`rounded-full border px-4 py-1.5 text-xs tracking-wide transition ${
                              neglectKey === n.key
                                ? "border-[#173D2B] bg-[#E5ABBC]"
                                : "border-[#173D2B]/20 hover:border-[#173D2B]"
                            }`}
                          >
                            {n.tab}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="rounded-2xl border border-[#173D2B]/10 bg-white/60 p-5">
                      <h4 className="font-serif text-lg">{activeNeglect.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#173D2B]/80">
                        {activeNeglect.body}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {activeNeglect.effects.map((e) => (
                          <li key={e} className="flex items-start gap-3 text-sm text-[#173D2B]/80">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E5ABBC]" />
                            <span>{e}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Final */}
            {stage === 4 && (
              <div className="mt-6 rounded-3xl bg-[#173D2B] p-7 text-[#F8F3EA]">
                <h3 className="font-serif text-2xl">¡Tu planta floreció!</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F3EA]/80">
                  Ya conoces lo esencial: semilla, nutrientes, agua y luz. Cuando
                  los cuatro elementos están en equilibrio, la planta prospera.
                  Puedes volver a cualquier paso para repasar o empezar de nuevo.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-5 rounded-full bg-[#E5ABBC] px-6 py-2.5 text-sm font-medium tracking-wide text-[#173D2B] transition hover:brightness-95 active:scale-95"
                >
                  Reiniciar guía
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}