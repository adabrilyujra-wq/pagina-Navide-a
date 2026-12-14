
"use client";

import { useEffect, useState } from "react";

type Resena = {
  id: number;
  nombre: string;
  calificacion: number;
  comentario: string;
  fecha: string;
};

export default function Resenas() {
  const [nombre, setNombre] = useState("");
  const [comentario, setComentario] = useState("");
  const [calificacion, setCalificacion] = useState(5);
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);

  // Cargar opiniones guardadas
  useEffect(() => {
    const guardadas = localStorage.getItem("agroclick-resenas");

    if (guardadas) {
      try {
        const datos = JSON.parse(guardadas);
        if (Array.isArray(datos)) {
          setResenas(datos);
        }
      } catch {
        setResenas([]);
      }
    }

    setCargando(false);
  }, []);

  // Guardar una nueva opinión
  function enviarResena(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!nombre.trim() || !comentario.trim()) {
      setMensaje("Completa todos los campos.");
      return;
    }

    const nuevaResena: Resena = {
      id: Date.now(),
      nombre: nombre.trim(),
      calificacion,
      comentario: comentario.trim(),
      fecha: new Date().toLocaleDateString("es-BO"),
    };

    const nuevasResenas = [nuevaResena, ...resenas];

    localStorage.setItem(
      "agroclick-resenas",
      JSON.stringify(nuevasResenas)
    );

    setResenas(nuevasResenas);
    setNombre("");
    setComentario("");
    setCalificacion(5);
    setMensaje("¡Gracias por dejar tu opinión!");

  }

  // Calcular promedio
  const promedio =
    resenas.length > 0
      ? (
          resenas.reduce(
            (total, r) => total + r.calificacion,
            0
          ) / resenas.length
        ).toFixed(1)
      : "0.0";

  return (
    <section
      id="resenas"
      className="scroll-mt-20 bg-white/50 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* ENCABEZADO */}
        <div className="mb-12 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
            Comunidad AgroClick
          </p>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
            Opiniones de nuestros visitantes
          </h2>

          <p className="mt-4 text-sm text-[#173D2B]/70">
            Tu opinión nos ayuda a mejorar.
          </p>

          <div className="mt-5">
            <span className="text-3xl font-serif">
              {promedio}
            </span>

            <span className="ml-2 text-[#D6A52D]">
              ★★★★★
            </span>

            <p className="mt-1 text-xs text-[#173D2B]/60">
              {resenas.length} opiniones recibidas
            </p>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* FORMULARIO */}
          <div className="rounded-2xl border border-[#173D2B]/15 bg-[#F8F3EA] p-7">

            <h3 className="font-serif text-2xl">
              Deja tu calificación
            </h3>

            <form
              onSubmit={enviarResena}
              className="mt-6 space-y-5"
            >

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Tu nombre
                </label>

                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Escribe tu nombre"
                  maxLength={60}
                  required
                  className="w-full rounded-xl border border-[#173D2B]/20 bg-white px-4 py-3 text-sm outline-none focus:border-[#173D2B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Tu calificación
                </label>

                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((estrella) => (
                    <button
                      key={estrella}
                      type="button"
                      onClick={() => setCalificacion(estrella)}
                      aria-label={`${estrella} estrellas`}
                      className={`text-3xl transition hover:scale-110 ${
                        estrella <= calificacion
                          ? "text-[#D6A52D]"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  {calificacion} de 5 estrellas
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Tu opinión
                </label>

                <textarea
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  placeholder="Cuéntanos qué te pareció nuestra página..."
                  maxLength={500}
                  required
                  rows={4}
                  className="w-full resize-none rounded-xl border border-[#173D2B]/20 bg-white px-4 py-3 text-sm outline-none focus:border-[#173D2B]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#173D2B] px-6 py-3 text-sm text-white transition hover:bg-[#24583E]"
              >
                Publicar opinión
              </button>

              {mensaje && (
                <p className="text-sm text-[#173D2B]" role="status">
                  {mensaje}
                </p>
              )}

            </form>
          </div>

          {/* LISTA DE OPINIONES */}
          <div>
            <h3 className="mb-6 font-serif text-2xl">
              Lo que dicen nuestros visitantes
            </h3>

            {cargando ? (
              <p className="text-sm text-gray-500">
                Cargando opiniones...
              </p>
            ) : resenas.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#173D2B]/20 p-8 text-center">
                <p className="text-sm text-[#173D2B]/60">
                  Todavía no hay opiniones.
                </p>

                <p className="mt-2 text-sm text-[#173D2B]/60">
                  ¡Sé la primera persona en calificar!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {resenas.map((r) => (
                  <article
                    key={r.id}
                    className="rounded-2xl border border-[#173D2B]/10 bg-white p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-medium">
                        {r.nombre}
                      </h4>

                      <span className="text-sm tracking-wider text-[#D6A52D]">
                        {"★".repeat(r.calificacion)}
                        {"☆".repeat(5 - r.calificacion)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#173D2B]/75">
                      {r.comentario}
                    </p>

                    <p className="mt-3 text-xs text-gray-400">
                      {r.fecha}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
