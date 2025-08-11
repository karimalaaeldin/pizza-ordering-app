"use client";
import FormFields from "@/components/form-fields/formFields";
import { Button } from "@/components/ui/button";
import { Pages, Routes } from "@/constant/enums";
import useFormFields from "@/hooks/useFormFields";
import { IFormField } from '../../../../../types/app';
import { useActionState, useEffect, useRef } from "react";
import { notifyError, notifySuccess } from "@/lib/toastify";
import { TTranslations } from "@/types/translations";
import Loader from "@/components/ui/loader";
import { signUp } from "@/server/_actions/auth";
import { ValidationErrors } from "@/validations/auth";
import { useRouter } from "next/navigation";
import { LanguageType } from "@/i18n.config";



const initialState: { message?: string, error?: ValidationErrors, status?: number | null, formData?: FormData | null } = {
    message: "",
    error: {},
    status: null,
    formData: null
}
export default function Form({ translations, locale }: { translations: TTranslations, locale: LanguageType }) {
    const router = useRouter();
    const [state, action, pending] = useActionState(signUp, initialState);
    const formRef = useRef<HTMLFormElement>(null);
    const { getFormFields } = useFormFields({ slug: Pages.SIGNUP, translations: translations });

    useEffect(() => {
        if (state.status && state.message) {
            if (state.status === 201) {
                notifySuccess(state.message, '!font-inherit');
                router.push(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`);
            } else {
                notifyError(state.message, '!font-inherit')
            }
        }
    }, [state.status, state.message, router, locale]);


    return (
        <>
            <form action={action} ref={formRef}>
                {getFormFields().map((field: IFormField) => {
                    const formField = state.formData?.get(field.name) as string;

                    return (
                        <div key={field.name} className="mb-3">
                            <FormFields {...field} error={state.error} defaultValue={formField} />
                        </div>
                    )
                })}
                <Button type="submit" className="w-full" disabled={pending}>
                    {pending ? <Loader /> : translations.auth.signUp.submit}
                </Button>
            </form>
        </>
    )
}
