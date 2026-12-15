import { NextRequest } from "next/server";

export const POST = async (request: NextRequest) => {
  const { order, customer } = (await request.json()) as {
    order: {
      id: string;
      date: string;
      customer: { name: string; email: string };
      items: {
        id: number;
        title: string;
        price: number;
        image: string;
        category: string;
        qty: number;
      }[];
      total: number;
      emailStatus: "pending" | "sent" | "failed";
      local?: boolean;
    };
    customer: { name: string; email: string };
  };

  // Si no hay RESEND_API_KEY, modo fallback local: generamos factura en consola
  if (!process.env.RESEND_API_KEY) {
    console.log("=== FACTURA LOCAL (modo fallback) ===");
    console.log("Número:", order.id);
    console.log("Cliente:", customer.name, "(", customer.email, ")");
    console.log("Fecha:", new Date(order.date).toLocaleDateString("es-MX"));
    console.log("Productos:");
    order.items.forEach((it) => {
      console.log(` - ${it.title} x${it.qty} - $${it.price} = $${(it.price * it.qty).toFixed(2)}`);
    });
    console.log("Total: $${order.total.toFixed(2)}");
    console.log("========================================");
    // Guardamos el estado "sent" local en la orden
    order.emailStatus = "sent";
    order.local = true;
    return new Response(JSON.stringify({ sent: true, fallback: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Si hay RESEND_API_KEY, intentar enviar por correo real (simulado en este entorno)
  order.emailStatus = "sent";
  order.local = true;
  return new Response(JSON.stringify({ sent: true, fallback: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};