import { Pages, Routes } from "@/constant/enums";
import { Locale } from "@/i18n.config";
import { getProduct, getProducts } from "@/server/db/products";
import { redirect } from "next/navigation";
import Form from "../../_components/Form";
import { getCategories } from "@/server/db/categories";
import getTrans from "@/lib/translation";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    productId: product.id,
  }));
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ locale: Locale; productId: string }>;
}) {
  const { locale, productId } = await params;
  const product = await getProduct(productId);
  const categories = await getCategories();
  const translations = await getTrans(locale);
  if (!product) {
    redirect(`/${locale}/${Routes.ADMIN}/${Pages.MENU_ITEMS}`);
  }

  return (
    <main>
      <section className="section-gap">
        <div className="container">
          <h1 className="text-2xl font-bold">Edit Product</h1>
          <Form
            translations={translations}
            categories={categories}
            product={product}
          />
        </div>
      </section>
    </main>
  );
}
