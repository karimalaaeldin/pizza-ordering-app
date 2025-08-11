import { cache } from "@/lib/cache";
import { DATABASE } from "@/lib/prisma";

export const getBestSellers = cache(
  (limit?: unknown) => {
    const bestSellers = DATABASE.product.findMany({
      where: {
        orders: {
          some: {},
        },
      },
      orderBy: {
        orders: {
          _count: "desc",
        },
      },
      include: {
        extras: true,
        sizes: true,
      },
      take: limit as number | undefined,
    });
    return bestSellers;
    // }, ['best-sellers'], { revalidate: 3600 });
  },
  ["best-sellers"],
  { revalidate: 60 }
);

export const getProductsByCategory = cache(
  () => {
    const categories = DATABASE.category.findMany({
      include: {
        products: {
          include: {
            sizes: true,
            extras: true,
          },
        },
      },
    });
    return categories;
  },
  ["products-by-category"],
  { revalidate: 3600 }
);

export const getProducts = cache(
  () => {
    const products = DATABASE.product.findMany({
      orderBy: {
        order: "asc",
      },
    });
    return products;
  },
  ["products"],
  { revalidate: 3600 }
);

export const getProduct = cache(
  (id: unknown) => {
    const product = DATABASE.product.findUnique({
      where: {
        id: id as string,
      },
      include: {
        sizes: true,
        extras: true,
      },
    });
    return product;
  },
  ["product"],
  { revalidate: 3600 }
);

