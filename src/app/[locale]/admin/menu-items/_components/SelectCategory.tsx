"use client";

import * as React from "react"

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Category } from "@prisma/client";
import { TTranslations } from "@/types/translations";
import { Label } from "@/components/ui/label";
import { useParams } from "next/navigation";
import { Languages } from "@/constant/enums";

export function SelectCategory({ categoryId, setCategoryId, categories, translations }: { categoryId: string, setCategoryId: React.Dispatch<React.SetStateAction<string>>, categories: Category[], translations: TTranslations }) {
    const currentItem = categories.find((item) => item.id === categoryId);
    const { locale } = useParams();
    return (
        <>
            <Label htmlFor="categoryId">{translations.category}</Label>
            <Select name="categoryId" onValueChange={(value) => setCategoryId(value)} defaultValue={categoryId}>
                <SelectTrigger className={`w-[180px] h-10 bg-gray-100 border-none focus:ring-0 ${locale === Languages.AR ? "flex-row-reverse" : "flex-row"}`}>
                    <SelectValue>{currentItem?.name}</SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-transparent border-none z-50 bg-gray-100">
                    <SelectGroup className="bg-background text-accent z-50">
                        {categories.map((category) => (
                            // <SelectItem key={category.id} value={category.id} className={`hover:!bg-primary hover:!text-white text-accent !bg-transparent`}>{category.name}</SelectItem>
                            <SelectItem key={category.id} value={category.id} className={`hover:!bg-primary hover:!text-white text-accent !bg-transparent ${locale === Languages.AR ? "flex-row-reverse" : "flex-row"}`}>{category.name}</SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </>
    )
}

