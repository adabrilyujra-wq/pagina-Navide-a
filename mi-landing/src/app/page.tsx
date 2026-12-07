export const dynamic = "force-dynamic";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
};

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.API_URL}/products?limit=6`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.products) ? (data.products as Product[]) : [];
  } catch {
    return [];
  }
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const benefits = [
  {
    icon: "🚜",
    title: "Envío directo al campo",
    text: "Llevamos semillas, abonos y herramientas hasta tu parcela con seguimiento en tiempo real y entrega en 48 a 72 horas.",
    glow: "hover:shadow-[0_0_40px_-8px_rgba(132,204,22,0.55)] hover:border-lime-400/50",
    chip: "from-lime-400/30 to-lime-700/10",
  },
  {
    icon: "🌱",
    title: "Semillas certificadas",
    text: "Todas nuestras semillas y plantines pasan control de calidad, con alto poder de germinación y origen garantizado.",
    glow: "hover:shadow-[0_0_40px_-8px_rgba(16,185,129,0.55)] hover:border-emerald-400/50",
    chip: "from-emerald-400/30 to-emerald-700/10",
  },
  {
    icon: "🛡️",
    title: "Garantía de cosecha",
    text: "Si tu pedido llega dañado o no cumple lo prometido, lo reponemos o te devolvemos el dinero, sin complicaciones.",
    glow: "hover:shadow-[0_0_40px_-8px_rgba(245,158,11,0.55)] hover:border-amber-400/50",
    chip: "from-amber-400/30 to-amber-600/10",
  },
];

const faqs = [
  {
    q: "¿Cuánto tarda en llegar mi pedido?",
    a: "Los pedidos se despachan en 24 horas y llegan en 48 a 72 horas a la mayoría de las zonas. En zonas rurales alejadas el plazo puede extenderse un poco; te avisamos al confirmar la compra.",
  },
  {
    q: "¿Las semillas son certificadas?",
    a: "Sí. Trabajamos con proveedores que garantizan origen, pureza y poder de germinación. Cada producto indica sus condiciones de siembra recomendadas.",
  },
  {
    q: "¿Cómo funciona la garantía?",
    a: "Si el producto llega dañado, vencido o no corresponde a lo pedido, lo reponemos o reembolsamos el importe completo. Solo debes avisarnos dentro de los 7 días posteriores a la entrega.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Aceptamos tarjetas de crédito y débito, transferencias bancarias y billeteras digitales. Todas las transacciones están cifradas.",
  },
  {
    q: "¿Ofrecen asesoría para elegir qué sembrar?",
    a: "Sí. Nuestro equipo agrónomo te orienta según tu tipo de suelo, clima y temporada para que elijas el cultivo y los insumos ideales.",
  },
];

const stats = [
  { value: "72 h", label: "Entrega al campo" },
  { value: "4.9★", label: "Valoración media" },
  { value: "+8k", label: "Agricultores felices" },
];

export default async function LandingAgroclick() {
  const products = await getProducts();

  return (
    <div className="relative min-h-screen scroll-smooth bg-slate-950 text-slate-100 antialiased selection:bg-lime-400/30 selection:text-lime-100">
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 shadow-lg shadow-black/30 backdrop-blur-xl">
          <a href="#inicio" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-lime-500 to-emerald-700 text-lg ring-1 ring-amber-300/40">
              🌿
            </span>
            <span className="text-lg font-semibold tracking-tight">
              AGRO
              <span className="bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent">
                CLICK
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <li>
              <a href="#beneficios" className="transition hover:text-lime-300">
                Beneficios
              </a>
            </li>
            <li>
              <a href="#catalogo" className="transition hover:text-lime-300">
                Catálogo
              </a>
            </li>
            <li>
              <a href="#faq" className="transition hover:text-lime-300">
                FAQ
              </a>
            </li>
          </ul>

          <a
            href="#catalogo"
            className="rounded-full bg-gradient-to-r from-emerald-600 to-lime-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-900/40 transition hover:scale-105 hover:from-emerald-500 hover:to-lime-400"
          >
            Ver productos
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section
          id="inicio"
          className="relative overflow-hidden px-6 pb-24 pt-36 sm:pt-44"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-emerald-700/30 blur-[120px]" />
            <div className="absolute -right-24 top-24 h-[26rem] w-[26rem] rounded-full bg-lime-600/20 blur-[120px]" />
            <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[100px]" />
            <div className="absolute left-[12%] top-[30%] h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300 shadow-[0_0_12px_4px_rgba(190,242,100,0.7)]" />
            <div className="absolute right-[18%] top-[22%] h-2 w-2 animate-pulse rounded-full bg-amber-200 shadow-[0_0_14px_5px_rgba(253,230,138,0.6)] [animation-delay:600ms]" />
            <div className="absolute left-[40%] top-[60%] h-1 w-1 animate-pulse rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.6)] [animation-delay:1200ms]" />
            <div className="absolute right-[35%] top-[75%] h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300 shadow-[0_0_12px_4px_rgba(190,242,100,0.6)] [animation-delay:300ms]" />
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-lime-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" />
                Temporada de siembra 2026
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                Todo para tu campo,
                <span className="block bg-gradient-to-r from-lime-300 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                  a un solo clic
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Semillas, abonos, plantas y herramientas de calidad para que tu
                cosecha crezca más fuerte. Envío directo a tu parcela,
                productos certificados y asesoría agronómica cuando la necesites.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#catalogo"
                  className="rounded-full bg-gradient-to-r from-emerald-600 to-lime-500 px-8 py-3.5 font-semibold text-white shadow-xl shadow-emerald-900/50 transition hover:-translate-y-0.5 hover:from-emerald-500 hover:to-lime-400"
                >
                  Explorar productos
                </a>
                <a
                  href="#beneficios"
                  className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 font-semibold text-slate-100 backdrop-blur transition hover:-translate-y-0.5 hover:border-lime-300/60 hover:text-lime-200"
                >
                  Por qué elegirnos
                </a>
              </div>
            </div>

            {/* Tarjeta decorativa */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-600/40 via-lime-300/20 to-amber-500/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-5xl">🌾</span>
                  <span className="rounded-full bg-lime-500/20 px-3 py-1 text-xs font-semibold text-lime-300 ring-1 ring-lime-400/30">
                    Calidad garantizada
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-bold">
                  De nuestra tierra a la tuya, con respaldo
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Cada pedido se revisa y se empaca con cuidado para que llegue
                  fresco y listo para sembrar.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-center"
                    >
                      <p className="bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-xl font-extrabold text-transparent">
                        {s.value}
                      </p>
                      <p className="mt-1 text-[11px] leading-tight text-slate-400">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section id="beneficios" className="relative scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-lime-300">
                Beneficios
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Todo pensado para que tu cultivo prospere
              </h2>
              <p className="mt-4 text-slate-400">
                Hacemos que abastecerte sea tan fácil como ver crecer tu cosecha.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {benefits.map((b) => (
                <article
                  key={b.title}
                  className={`group rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8 transition duration-300 hover:-translate-y-1 ${b.glow}`}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${b.chip} text-2xl ring-1 ring-white/10 transition group-hover:scale-110`}
                  >
                    {b.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CATÁLOGO */}
        <section id="catalogo" className="relative scroll-mt-24 px-6 py-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-300/30 to-transparent" />
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-lime-300">
                  Catálogo
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Productos destacados de temporada
                </h2>
              </div>
              <p className="max-w-sm text-sm text-slate-400">
                Una selección de nuestros insumos más buscados, listos para
                enviarse a tu campo.
              </p>
            </div>

            {products.length > 0 ? (
              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-lg shadow-black/30 transition duration-300 hover:-translate-y-1.5 hover:border-lime-300/40 hover:shadow-[0_0_45px_-12px_rgba(190,242,100,0.35)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-slate-100 to-slate-300">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-4 transition duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
                        Selección AgroClick
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="w-fit rounded-full border border-lime-400/30 bg-lime-500/10 px-3 py-1 text-xs font-medium capitalize text-lime-300">
                        {item.category}
                      </span>
                      <h3 className="mt-4 text-lg font-semibold leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-6">
                        <p className="bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-2xl font-extrabold text-transparent">
                          {formatPrice(item.price)}
                        </p>
                        <button
                          type="button"
                          className="rounded-full bg-gradient-to-r from-emerald-600 to-lime-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/40 transition hover:scale-105 hover:from-emerald-500 hover:to-lime-400 active:scale-95"
                        >
                          Añadir 🛒
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12 rounded-3xl border border-dashed border-white/20 bg-white/[0.03] px-6 py-20 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-300/10 text-3xl ring-1 ring-lime-300/30">
                  🌱
                </div>
                <h3 className="mt-6 text-xl font-semibold">
                  Estamos preparando la cosecha
                </h3>
                <p className="mx-auto mt-2 max-w-md text-slate-400">
                  No pudimos cargar el catálogo en este momento. Vuelve a
                  intentarlo en unos minutos; estamos regando el inventario.
                </p>
                <a
                  href="#inicio"
                  className="mt-8 inline-block rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold transition hover:border-lime-300/60 hover:text-lime-200"
                >
                  Volver al inicio
                </a>
              </div>
            )}
          </div>
        </section>

        {/* BANNER URGENCIA */}
        <section className="px-6 py-12">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-emerald-700 via-lime-600 to-amber-500 p-1">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-slate-950/40 px-8 py-14 text-center backdrop-blur-sm sm:px-16">
              <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-amber-300/30 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-lime-300/20 blur-3xl" />
              <p className="relative inline-block animate-pulse rounded-full bg-amber-300 px-4 py-1 text-xs font-bold uppercase tracking-widest text-slate-900">
                ⏳ Oferta de temporada
              </p>
              <h2 className="relative mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Hasta 30% de descuento en insumos seleccionados
              </h2>
              <p className="relative mx-auto mt-4 max-w-2xl text-lg text-lime-50/90">
                Prepara tu siembra con los mejores precios del año. Stock
                limitado mientras dure la temporada.
              </p>
              <a
                href="#catalogo"
                className="relative mt-8 inline-block rounded-full bg-white px-9 py-3.5 font-bold text-emerald-700 shadow-xl transition hover:scale-105 hover:bg-lime-100"
              >
                Aprovechar descuentos
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-lime-300">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Preguntas frecuentes
              </h2>
            </div>

            <div className="mt-12 space-y-4">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] transition open:border-lime-300/40 open:bg-white/[0.07]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-300/10 text-xl text-lime-300 transition duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-slate-400">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-slate-950 px-6 pb-10 pt-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-lime-500 to-emerald-700 text-lg ring-1 ring-amber-300/40">
                🌿
              </span>
              <span className="text-lg font-semibold">
                AGRO
                <span className="text-lime-300">CLICK</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Insumos agrícolas de calidad, enviados a tu campo y respaldados
              por expertos para que tu cosecha crezca sin límites.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-lime-300">
              Tienda
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#catalogo" className="transition hover:text-white">
                  Productos destacados
                </a>
              </li>
              <li>
                <a href="#beneficios" className="transition hover:text-white">
                  Beneficios
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-lime-300">
              Ayuda
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Envíos y entregas
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Garantía
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Métodos de pago
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-lime-300">
              Contacto
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>hola@agroclick.com</li>
              <li>Lun - Sáb · 8:00 a 19:00</li>
              <li>Asesoría agronómica disponible</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 AGROCLICK. Todos los derechos reservados.</p>
          <p>Hecho con 💚 para quienes cultivan el futuro</p>
        </div>
      </footer>
    </div>
  );
}
