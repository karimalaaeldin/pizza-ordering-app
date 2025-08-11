import Link from "@/components/link";
import { Pages, Routes } from "@/constant/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { Product } from "@prisma/client";
import Image from "next/image";

export default async function MenuItems({ products }: { products: Product[] }) {
  const locale = await getCurrentLocale();
  const translations = await getTrans(locale);
  console.log(products);
  return products && products.length > 0 ? (
    <ul className="grid grid-cols-3 sm:max-w-[625px] mx-auto gap-4">
      {products.map((product) => (
        <li
          key={product.id}
          className="bg-gray-100 hover:bg-gray-200 duration-200 transition-colors"
        >
          <Link
            href={`/${locale}/${Routes.ADMIN}/${Pages.MENU_ITEMS}/${product.id}/${Pages.EDIT}`}
            className="element-center flex-col py-4"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={100}
              height={100}
            />
            <h3 className="text-lg font-medium text-accent">{product.name}</h3>
          </Link>
        </li>
      ))}
    </ul>
  ) : (
    <div>{translations.noProductsFound}</div>
  );
}
