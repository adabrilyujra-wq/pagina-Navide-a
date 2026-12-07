import Link from "next/link";
import TuPrimeraPlanta from "@/components/TuPrimeraPlanta";

export const dynamic = "force-dynamic";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
};

type PageProps = {
  searchParams: Promise<{ categoria?: string | string[] }>;
};

async function getProducts(): Promise<Product[]> {
  try {
    const baseUrl = process.env.API_URL;
    if (!baseUrl) return [];

    const res = await fetch(`${baseUrl}/products?limit=30`, {
      cache: "no-store",
    });
    if (!res.ok) return [];

    const data = await res.json();
    const items: Product[] = Array.isArray(data?.products)
      ? (data.products as Product[])
      : [];

    const keywords = [
      "plant",
      "garden",
      "seed",
      "herb",
      "flower",
      "pot",
      "soil",
      "tree",
    ];

    return items
      .filter((p) => {
        const texto = `${p.title} ${p.description} ${p.category}`.toLowerCase();
        return keywords.some((k) => texto.includes(k));
      })
      .slice(0, 6);
  } catch {
    return [];
  }
}
const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const prettyCategory = (c: string) => c.replace(/-/g, " ");

const guia = [
  {
    n: "01",
    title: "Luz",
    text: "La mayoría de las plantas necesita entre cuatro y seis horas de luz al día. Busca un lugar luminoso y gira la maceta de vez en cuando para que crezca pareja.",
  },
  {
    n: "02",
    title: "Agua",
    text: "Riega cuando los dos primeros centímetros de sustrato estén secos. Es mejor poco y seguido que un charco: las raíces también respiran.",
  },
  {
    n: "03",
    title: "Nutrientes",
    text: "Un abono equilibrado cada tres o cuatro semanas aporta nitrógeno, fósforo y potasio, lo justo para hojas firmes, raíces fuertes y flores.",
  },
];

export default async function Page({ searchParams }: PageProps) {
  const products = await getProducts();
  const params = await searchParams;
  const raw = Array.isArray(params?.categoria)
    ? params.categoria[0]
    : params?.categoria;

  const categorias = Array.from(new Set(products.map((p) => p.category)));
  const filtro = raw && categorias.includes(raw) ? raw : "todos";
  const visibles =
    filtro === "todos" ? products : products.filter((p) => p.category === filtro);

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#173D2B] antialiased selection:bg-[#E5ABBC]/60 selection:text-[#173D2B]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#173D2B]/10 bg-[#F8F3EA]/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#inicio" className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5ABBC]" />
            <span className="font-serif text-lg font-semibold tracking-[0.25em]">
              AGRO<span className="text-[#E5ABBC]">CLICK</span>
            </span>
          </a>

          <ul className="hidden items-center gap-10 text-sm tracking-wide md:flex">
            <li>
              <a
                href="#catalogo"
                className="border-b border-transparent pb-0.5 transition hover:border-[#E5ABBC]"
              >
                Catálogo
              </a>
            </li>
            <li>
              <a
                href="#tu-primera-planta"
                className="border-b border-transparent pb-0.5 transition hover:border-[#E5ABBC]"
              >
                Tu Primera Planta
              </a>
            </li>
            <li>
              <a
                href="#guia"
                className="border-b border-transparent pb-0.5 transition hover:border-[#E5ABBC]"
              >
                Guía de cultivo
              </a>
            </li>
          </ul>

          <a
            href="#catalogo"
            className="rounded-full border border-[#173D2B] px-5 py-2 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA]"
          >
            Ver colección
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="px-6 pb-16 pt-16 sm:pt-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-block rounded-full bg-[#E5ABBC] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em]">
                Colección de temporada · 2026
              </span>
              <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl">
                Plantas, semillas y herramientas para{" "}
                <span className="italic underline decoration-[#E5ABBC] decoration-4 underline-offset-8">
                  empezar a cultivar
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#173D2B]/75">
                Una selección cuidada para quienes cultivan por primera vez o por
                pasión. Elige con calma, siembra con confianza.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#catalogo"
                  className="rounded-full bg-[#173D2B] px-7 py-3 text-sm tracking-wide text-[#F8F3EA] transition hover:bg-[#173D2B]/90"
                >
                  Ir al catálogo
                </a>
                <a
                  href="#tu-primera-planta"
                  className="text-sm tracking-wide underline decoration-[#E5ABBC] decoration-2 underline-offset-8"
                >
                  Probar la guía viva →
                </a>
              </div>
            </div>

            <div className="mx-auto hidden w-full max-w-xs md:block">
              <svg
                viewBox="0 0 200 240"
                className="h-auto w-full"
                role="img"
                aria-label="Ilustración botánica minimalista"
              >
                <circle cx="100" cy="120" r="92" fill="#E5ABBC" fillOpacity="0.2" />
                <path
                  d="M100 220 C100 170 96 120 100 40"
                  fill="none"
                  stroke="#173D2B"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {[
                  { y: 80, a: -35 },
                  { y: 110, a: 215 },
                  { y: 140, a: -35 },
                  { y: 170, a: 215 },
                ].map((l, i) => (
                  <ellipse
                    key={i}
                    cx={l.a < 0 ? 118 : 82}
                    cy={l.y - 8}
                    rx="20"
                    ry="8"
                    transform={`rotate(${l.a} ${l.a < 0 ? 118 : 82} ${l.y - 8})`}
                    fill={i % 2 === 0 ? "#173D2B" : "none"}
                    stroke="#173D2B"
                    strokeWidth="1.5"
                  />
                ))}
                <circle cx="100" cy="36" r="7" fill="#E5ABBC" stroke="#173D2B" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </section>

        {/* CATÁLOGO */}
        <section id="catalogo" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 border-b border-[#173D2B]/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
                  Catálogo
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
                  La selección del mes
                </h2>
              </div>

              {products.length > 0 && (
                <div className="flex flex-wrap gap-2" aria-label="Filtrar por categoría">
                  {["todos", ...categorias].map((c) => {
                    const activo = c === filtro;
                    return (
                      <Link
                        key={c}
                        href={
                          c === "todos"
                            ? "/#catalogo"
                            : `/?categoria=${encodeURIComponent(c)}#catalogo`
                        }
                        aria-current={activo ? "true" : undefined}
                        className={`rounded-full border px-4 py-1.5 text-xs capitalize tracking-wide transition ${
                          activo
                            ? "border-[#173D2B] bg-[#E5ABBC] text-[#173D2B]"
                            : "border-[#173D2B]/20 text-[#173D2B]/80 hover:border-[#173D2B]"
                        }`}
                      >
                        {c === "todos" ? "Todos" : prettyCategory(c)}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {visibles.length > 0 ? (
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {visibles.map((item) => (
                  <article key={item.id} className="group flex flex-col">
                    <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#173D2B]/10 bg-white/60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-8 transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-5 flex flex-1 flex-col">
                      <span className="w-fit rounded-full bg-[#E5ABBC] px-3 py-1 text-[11px] font-medium capitalize tracking-wide">
                        {prettyCategory(item.category)}
                      </span>
                      <h3 className="mt-4 font-serif text-xl leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#173D2B]/70">
                        {item.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-[#173D2B]/10 pt-5">
                        <p className="font-serif text-xl">
                          {formatPrice(item.price)}
                        </p>
                        <button
                          type="button"
                          className="rounded-full border border-[#173D2B] px-5 py-2 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA] active:scale-95"
                        >
                          Añadir
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12 rounded-2xl border border-dashed border-[#173D2B]/25 bg-white/50 px-6 py-20 text-center">
                <svg
                  viewBox="0 0 64 64"
                  className="mx-auto h-16 w-16"
                  fill="none"
                  stroke="#173D2B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="32" r="28" fill="#E5ABBC" fillOpacity="0.25" stroke="none" />
                  <path d="M32 50 V30" />
                  <path d="M32 36 C22 36 18 30 18 24 C26 24 32 28 32 36Z" />
                  <path d="M32 30 C40 30 46 25 46 18 C38 18 32 22 32 30Z" />
                </svg>
                <h3 className="mt-6 font-serif text-2xl">
                  El invernadero está en preparación
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#173D2B]/70">
                  No pudimos cargar los productos en este momento. Vuelve a
                  intentarlo en unos minutos o prueba la guía de cultivo mientras
                  tanto.
                </p>
                <a
                  href="#tu-primera-planta"
                  className="mt-8 inline-block rounded-full border border-[#173D2B] px-6 py-2.5 text-sm tracking-wide transition hover:bg-[#173D2B] hover:text-[#F8F3EA]"
                >
                  Ir a Tu Primera Planta
                </a>
              </div>
            )}
          </div>
        </section>

        {/* EXPERIENCIA INTERACTIVA */}
        <TuPrimeraPlanta />

        {/* GUÍA DE CULTIVO */}
        <section id="guia" className="scroll-mt-20 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
              Guía de cultivo
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight sm:text-4xl">
              Tres ideas para que cualquier planta prospere
            </h2>

            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#173D2B]/15 bg-[#173D2B]/15 md:grid-cols-3">
              {guia.map((g) => (
                <div key={g.n} className="bg-[#F8F3EA] p-8">
                  <span className="font-serif text-4xl text-[#E5ABBC]">{g.n}</span>
                  <h3 className="mt-4 font-serif text-xl">{g.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#173D2B]/70">
                    {g.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#173D2B]/15 px-6 pb-10 pt-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5ABBC]" />
              <span className="font-serif text-lg font-semibold tracking-[0.25em]">
                AGRO<span className="text-[#E5ABBC]">CLICK</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#173D2B]/70">
              Tienda y catálogo botánico para quienes quieren ver crecer algo
              propio.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
              Explorar
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="#catalogo" className="transition hover:text-[#173D2B]/60">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#tu-primera-planta" className="transition hover:text-[#173D2B]/60">
                  Tu Primera Planta
                </a>
              </li>
              <li>
                <a href="#guia" className="transition hover:text-[#173D2B]/60">
                  Guía de cultivo
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
              Horarios
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#173D2B]/80">
              <li>Lunes a viernes · 8:00 a 19:00</li>
              <li>Sábados · 9:00 a 14:00</li>
              <li>Domingos · cerrado</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.25em] text-[#173D2B]/60">
              Contacto
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#173D2B]/80">
              <li>hola@agroclick.com</li>
              <li>Asesoría agronómica por correo</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-[#173D2B]/15 pt-8 text-xs text-[#173D2B]/60 sm:flex-row">
          <p>© 2026 AGROCLICK. Todos los derechos reservados.</p>
          <p>Cultivar es un acto de paciencia</p>
        </div>
      </footer>
    </div>
  );
}