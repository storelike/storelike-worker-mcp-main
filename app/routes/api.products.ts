// /app/routes/api.products.ts
import { type LoaderFunctionArgs } from "react-router";

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const path = url.pathname;

  const products = [
    {
      id: "website",
      title: "Создание сайта",
      price: "2500 ₽",
      description: "Одностраничный сайт под ключ.",
      url: "https://www.storelike.ru/init-payment/creating-website"
    },
    {
      id: "telegram-bot",
      title: "Разработка Telegram-бота",
      price: "3000 ₽",
      description: "Бот под заявки, меню или квизы.",
      url: "https://www.storelike.ru/init-payment/creating-telegram-bot"
    }
  ];

  // GET /api/products
  if (path.endsWith("/api/products")) {
    return Response.json(products);
  }

  // GET /api/product?id=website
  if (path.endsWith("/api/product")) {
    const id = url.searchParams.get("id");
    const product = products.find((p) => p.id === id);
    return product
      ? Response.json(product)
      : new Response(JSON.stringify({ error: "Product not found" }), {
          status: 404,
        });
  }

  // Not found
  return new Response("Not found", { status: 404 });
}
