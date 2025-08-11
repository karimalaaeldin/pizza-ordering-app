"use client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Loader from '@/components/ui/loader';
import { notifyError, notifySuccess } from '@/lib/toastify';
import { TTranslations } from '@/types/translations';
import { ValidationErrors } from '@/validations/auth';
import React, { useActionState, useEffect } from 'react';
import { addCategory } from '../_actions/category';

type InitialStateType = {
    message?: string;
    error?: ValidationErrors;
    status?: number | null
};

const initialState: InitialStateType = {
    message: "",
    error: {},
    status: null
}

export default function Form({ translations }: { translations: TTranslations }) {
    const [state, action, pending] = useActionState(addCategory, initialState);



    useEffect(() => {
        if (state?.message && state.status && !pending) {
            if (state.status === 201) {
                notifySuccess(`${state.message}`);
            } else {
                notifyError(`${state.message}`);
            }
        }
    }, [pending, state]);

    return (
        <form action={action}>
            <div className='space-y-2'>
                <Label htmlFor='name'>{translations.admin.categories.form.name.label}</Label>
                <div className='flex items-center gap-4'>
                    <Input type='text' name='name' id='name' placeholder={translations.admin.categories.form.name.placeholder} />
                    <Button type='submit' size={"lg"} disabled={pending}>
                        {pending ? <Loader /> : translations.create}
                    </Button>
                </div>
                {typeof state.error === 'object' && state.error?.name && (
                    <p className="text-sm text-destructive">{state.error?.name}</p>
                )}
            </div>
        </form>
    )
}
