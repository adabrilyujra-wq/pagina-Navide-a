export const dynamic = "force-dynamic";

interface Producto {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export default async function LandingNavidena() {
  let productos: Producto[] = [];

  try {
    const res = await fetch(`${process.env.API_URL}/products?limit=6`, {
      cache: "no-store",
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    if (res.ok) {
      productos = await res.json();
    }
  } catch (error) {
    console.error("Error al conectar con la API:", error);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="bg-gradient-to-b from-red-900 to-slate-950 py-20 px-6 text-center">
        <span className="inline-block rounded-full bg-red-600/20 border border-red-500/40 px-4 py-1 text-sm font-medium text-red-300 mb-4">
          🎄 Especial de Navidad 2026
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          Encuentra el Regalo Perfecto
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-300 mb-8">
          Explora nuestra selección especial con envíos rápidos para que tus fiestas sean inolvidables.
        </p>
        <a
          href="#catalogo"
          className="inline-block rounded-lg bg-red-600 px-8 py-3 font-semibold text-white hover:bg-red-500 transition"
        >
          Ver Catálogo
        </a>
      </header>

      <main id="catalogo" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Ofertas Destacadas
        </h2>

        {productos.length === 0 ? (
          <p className="text-center text-slate-400">
            No se pudieron cargar los productos en este momento. Intenta recargar la página.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {productos.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg"
              >
                <div>
                  <div className="h-48 w-full bg-white rounded-xl p-4 mb-4 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold mt-1 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800">
                  <span className="text-2xl font-extrabold text-white">
                    ${item.price.toFixed(2)}
                  </span>
                  <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500 transition">
                    Comprar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 Tienda Navideña • Desarrollado con Next.js
      </footer>
    </div>
  );
}
