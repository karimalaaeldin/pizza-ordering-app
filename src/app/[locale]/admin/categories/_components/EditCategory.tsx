"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Languages } from "@/constant/enums";
import { TTranslations } from "@/types/translations";
import { ValidationErrors } from "@/validations/auth";
import { EditIcon } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useActionState, useEffect } from "react";
import { updateCategory } from "../_actions/category";
import Loader from "@/components/ui/loader";
import { notifyError, notifySuccess } from "@/lib/toastify";
import { Category } from "@prisma/client";

type InitialState = {
  message?: string;
  error?: ValidationErrors | string;
  status: number;
};
const initialState: InitialState = {
  message: "",
  error: {},
  status: 0,
};
export default function EditCategory({
  translations,
  category,
}: {
  translations: TTranslations;
  category: Category;
}) {
  const [state, action, pending] = useActionState(
    async (prevState: InitialState, formData: FormData) => {
      return updateCategory(category.id, prevState, formData);
    },
    initialState
  );
  const { locale } = useParams();

  useEffect(() => {
    if (state?.message && state.status && !pending) {
      if (state.status === 200) {
        notifySuccess(`${state.message}`, "!font-inherit");
      } else {
        notifyError(`${state.message}`, "!font-inherit");
      }
    }
  }, [pending, state]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <EditIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle
            className={locale === Languages.AR ? "!text-right" : "!text-left"}
          >
            {translations.admin.categories.form.editName}
          </DialogTitle>
        </DialogHeader>
        <form action={action} className="pt-4">
          <div className="flex items-center gap-4">
            <Label htmlFor="categoryName" className="text-right">
              {translations.admin.categories.form.name.label}
            </Label>
            <div className="flex-1 relative">
              <Input
                id="categoryName"
                name="categoryName"
                type="text"
                defaultValue={category.name}
                placeholder={
                  translations.admin.categories.form.name.placeholder
                }
              />
              {typeof state.error === "object" && state.error?.categoryName && (
                <p className="text-sm text-destructive absolute top-12">
                  {state.error?.categoryName}
                </p>
              )}
            </div>
          </div>
          <DialogFooter className="mt-10">
            <Button type="submit" disabled={pending}>
              {pending ? <Loader /> : translations.save}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
