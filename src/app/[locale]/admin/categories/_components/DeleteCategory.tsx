"use client"
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { deleteCategory } from '../_actions/category'
import { notifyError, notifySuccess } from '@/lib/toastify'

type StateType = {
    isLoading?: boolean,
    message?: string,
    status?: number | null
}

export default function DeleteCategory({ id }: { id: string }) {
    const [state, setState] = useState<StateType>({
        isLoading: false,
        message: "",
        status: null
    });

    const handleDelete = async () => {
        console.log("Delete category")
        try {
            setState((prev) => {
                return { ...prev, isLoading: true }
            });

            const res = await deleteCategory(id);

            setState((prev) => {
                return { ...prev, message: res.message, status: res.status }
            });

        } catch (error) {
            console.error(error);
        } finally {
            setState((prev) => {
                return { ...prev, isLoading: false }
            });
        }
    }

    useEffect(() => {
        if (state?.message && state.status && !state.isLoading) {
            if (state.status === 200) {
                notifySuccess(`${state.message}`, "!font-inherit");
            } else {
                notifyError(`${state.message}`, "!font-inherit");
            }
        }
    }, [state]);


    return (
        <div>
            <Button variant="secondary" disabled={state.isLoading} onClick={handleDelete}>
                <Trash2 />
            </Button>
        </div>
    )
}
