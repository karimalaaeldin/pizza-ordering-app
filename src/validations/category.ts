import { TTranslations } from "@/types/translations";
import * as z from "zod";

export const addCategorySchema = (translations: TTranslations) => {
    return z.object({
        name: z.string().trim().min(1, {
            message: translations.admin.categories.form.name.validation.required,
        }),
    });
};

export const updateCategorySchema = (translations: TTranslations) => {
    return z.object({
        categoryName: z.string().trim().min(1, {
            message: translations.admin.categories.form.name.validation.required,
        }),
    });
};