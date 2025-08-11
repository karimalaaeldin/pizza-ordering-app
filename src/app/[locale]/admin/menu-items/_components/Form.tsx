"use client";
import FormFields from "@/components/form-fields/formFields";
import { Button } from "@/components/ui/button";
import { Pages, Routes } from "@/constant/enums";
import useFormFields from "@/hooks/useFormFields";
import { IFormField } from "@/types/app";
import { TTranslations } from "@/types/translations";
import { CameraIcon } from "lucide-react";
import Image from "next/image";
import React, { useActionState, useEffect, useState } from "react";
import { SelectCategory } from "./SelectCategory";
import { Category, Extra, Size } from "@prisma/client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ItemOptions, { ItemOptionKeys } from "./ItemOptions";
import Link from "@/components/link";
import { useParams } from "next/navigation";
import { ValidationErrors } from "@/validations/auth";
import { addProduct, deleteProduct, updateProduct } from "../_action/product";
import Loader from "@/components/ui/loader";
import { notifyError, notifySuccess } from "@/lib/toastify";
import { TProduct } from "@/types/product";

export default function Form({
  translations,
  categories,
  product,
}: {
  translations: TTranslations;
  categories: Category[];
  product?: TProduct;
}) {
  const [selectedImage, setSelectedImage] = useState(
    product ? product.image : ""
  );
  const { getFormFields } = useFormFields({
    slug: `/${Routes.ADMIN}/${Pages.MENU_ITEMS}`,
    translations,
  });
  const [categoryId, setCategoryId] = useState(
    product ? product.categoryId : categories[0].id
  );
  const [sizes, setSizes] = useState<Partial<Size>[]>(
    product ? product.sizes : []
  );
  const [extra, setExtra] = useState<Partial<Extra>[]>(
    product ? product.extras : []
  );

  const formData = new FormData();
  Object.entries(product ?? {}).forEach(([key, value]) => {
    if (value !== null && value !== undefined && key !== "image") {
      formData.append(key, value.toString());
    }
  });
  console.log(formData.get("name"));

  const initialState: {
    message?: string;
    error?: ValidationErrors;
    status: number | null;
    formData?: FormData | null;
  } = {
    message: "",
    error: {},
    status: null,
    formData: formData,
  };

  const [state, action, pending] = useActionState(
    product
      ? updateProduct.bind(null, {
          productId: product.id,
          options: { sizes: sizes, extras: extra },
        })
      : addProduct.bind(null, {
          categoryId: categoryId,
          options: { sizes: sizes, extras: extra },
        }),
    initialState
  );

  useEffect(() => {
    if (state?.message && state.status && !pending) {
      if (state.status === 201 || state.status === 200) {
        notifySuccess(`${state.message}`);
      } else {
        notifyError(`${state.message}`);
      }
    }
  }, [pending, state]);

  return (
    <>
      <form action={action} className="flex flex-col md:flex-row gap-10">
        <div className="flex flex-col">
          <UploadImage
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
          />
          {state?.error?.image && (
            <p className="text-sm text-destructive text-center mt-4 font-medium">
              {state.error?.image}
            </p>
          )}
        </div>

        <div className="flex-1">
          {getFormFields().map((field: IFormField) => {
            const fieldValue =
              state?.formData?.get(field.name) ?? formData.get(field.name);
            return (
              <div key={field.name} className="mb-3">
                <FormFields
                  {...field}
                  error={state?.error}
                  defaultValue={fieldValue as string}
                />
              </div>
            );
          })}
          <div className="flex flex-col gap-3 mb-4">
            <SelectCategory
              categoryId={categoryId}
              setCategoryId={setCategoryId}
              categories={categories}
              translations={translations}
            />
            <AddSize
              translations={translations}
              setSizes={setSizes}
              sizes={sizes}
            />
            <AddExtra
              translations={translations}
              setExtra={setExtra}
              extra={extra}
            />
          </div>
          <FormAction
            translations={translations}
            pending={pending}
            product={product}
          />
        </div>
      </form>
    </>
  );
}

const UploadImage = ({
  selectedImage,
  setSelectedImage,
}: {
  selectedImage: string;
  setSelectedImage: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
    }
  };

  return (
    <div className="group relative w-[200px] h-[200px] overflow-hidden rounded-full mx-auto md:mx-0">
      {selectedImage && (
        <Image
          src={selectedImage}
          alt={"Add Product Image"}
          width={200}
          height={200}
          className="rounded-full object-cover"
        />
      )}

      <div
        className={`${
          selectedImage
            ? "group-hover:opacity-[1] opacity-0 transition-opacity duration-200"
            : ""
        } absolute top-0 left-0 w-full h-full bg-gray-50/40`}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          id="image-upload"
          name="image"
          onChange={handleImageChange}
        />
        <label
          htmlFor="image-upload"
          className="border rounded-full w-[200px] h-[200px] element-center cursor-pointer flex-col"
        >
          <CameraIcon className="!w-8 !h-8 text-accent" />
          <span className="text-accent text-sm">Upload your image</span>
        </label>
      </div>
    </div>
  );
};
const FormAction = ({
  translations,
  pending,
  product,
}: {
  translations: TTranslations;
  pending: boolean;
  product?: TProduct;
}) => {
  const { locale } = useParams();
  const [state, setState] = useState<{
    pending: boolean;
    status: number | null;
    message?: string;
  }>({
    pending: false,
    message: "",
    status: null,
  });
  const handleDelete = async (id: string) => {
    try {
      setState((prev) => {
        return { ...prev, pending: true };
      });
      const response = await deleteProduct(id);
      setState((prev) => {
        return { ...prev, status: response.status, message: response.message };
      });

      if (response?.message && response.status && !pending) {
        if (response.status === 200) {
          notifySuccess(`${response.message}`);
        } else {
          notifyError(`${response.message}`);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setState((prev) => {
        return { ...prev, pending: false };
      });
    }
  };
  return (
    <div className="flex flex-col gap-3">
      <div
        className={`${product ? "grid grid-cols-2" : "flex flex-col"} gap-4`}
      >
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? (
            <Loader />
          ) : product ? (
            translations.save
          ) : (
            translations.create
          )}
        </Button>
        {product && (
          <Button
            variant="outline"
            disabled={state.pending}
            onClick={() => handleDelete(product.id)}
          >
            {state.pending ? <Loader /> : translations.delete}
          </Button>
        )}
      </div>
      <Link href={`/${locale}/${Routes.ADMIN}/${Pages.MENU_ITEMS}`}>
        <Button type="button" className="w-full" variant={"outline"}>
          {translations.cancel}
        </Button>
      </Link>
    </div>
  );
};
const AddSize = ({
  translations,
  setSizes,
  sizes,
}: {
  translations: TTranslations;
  setSizes: React.Dispatch<React.SetStateAction<Partial<Size>[]>>;
  sizes: Partial<Size>[];
}) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-96 bg-gray-200 rounded-md px-4"
    >
      <AccordionItem value="item-1" className="border-none">
        <AccordionTrigger className="text-black text-base font-medium hover:no-underline">
          {translations.sizes}
        </AccordionTrigger>
        <AccordionContent>
          <ItemOptions
            translations={translations}
            setState={setSizes}
            state={sizes}
            optionKeys={ItemOptionKeys.SIZES}
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
const AddExtra = ({
  translations,
  setExtra,
  extra,
}: {
  translations: TTranslations;
  setExtra: React.Dispatch<React.SetStateAction<Partial<Extra>[]>>;
  extra: Partial<Extra>[];
}) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-96 bg-gray-200 rounded-md px-4"
    >
      <AccordionItem value="item-1" className="border-none">
        <AccordionTrigger className="text-black text-base font-medium hover:no-underline">
          {translations.extrasIngredients}
        </AccordionTrigger>
        <AccordionContent>
          <ItemOptions
            translations={translations}
            setState={setExtra}
            state={extra}
            optionKeys={ItemOptionKeys.EXTRAS}
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
