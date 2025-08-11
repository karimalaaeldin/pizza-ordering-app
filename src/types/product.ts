import { Prisma } from "@prisma/client";

export type TProductByCategory = Prisma.CategoryGetPayload<{
  include: {
    products: {
      include: {
        sizes: true;
        extras: true;
      };
    };
  };
}>;
export type TProduct = Prisma.ProductGetPayload<{
  include: {
    sizes: true;
    extras: true;
  };
}>;
