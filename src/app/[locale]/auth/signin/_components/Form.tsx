"use client";
import FormFields from "@/components/form-fields/formFields";
import { Button } from "@/components/ui/button";
import { Pages, Routes } from "@/constant/enums";
import useFormFields from "@/hooks/useFormFields";
import { IFormField } from '../../../../../types/app';
import { useRef, useState } from "react";
import { signIn } from 'next-auth/react';
import { notifyError, notifySuccess } from "@/lib/toastify";
import { TTranslations } from "@/types/translations";
import Loader from "@/components/ui/loader";
import { useRouter } from "next/navigation";
import { LanguageType } from "@/i18n.config";



export default function Form({ translations, locale }: { translations: TTranslations, locale: LanguageType }) {
    const router = useRouter();
    const formRef = useRef<HTMLFormElement>(null);
    const [error, setError] = useState({});
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { getFormFields } = useFormFields({ slug: Pages.LOGIN, translations: translations });

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formRef.current) return;

        const formData = new FormData(formRef.current);
        const data: Record<string, string> = {};

        formData.forEach((value, key) => {
            data[key] = value.toString();
        });

        try {
            setIsLoading(true);
            const response = await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false
            });

            if (response?.error) {
                const validationError = JSON.parse(response?.error).validationError;
                setError(validationError);
                const responseError = JSON.parse(response?.error).responseError;
                if (responseError) {
                    notifyError(responseError, "!font-inherit");
                }
            }

            if (response?.ok) {
                notifySuccess(translations.messages.loginSuccessful, "!font-inherit");
                router.push(`/${locale}/${Routes.PROFILE}`);
            }

        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <form onSubmit={onSubmit} ref={formRef}>
                {getFormFields().map((field: IFormField) => (
                    <div key={field.name} className="mb-3">
                        <FormFields {...field} error={error} />
                    </div>
                ))}
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader /> : translations.auth.login.submit}
                </Button>
            </form>
        </>
    )
}
