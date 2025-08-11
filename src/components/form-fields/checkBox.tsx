import React from 'react'
import { Label } from '../ui/label'
import { Checkbox as ShadcnCheckbox } from '../ui/checkbox'
import { IFormField } from '@/types/app'
import { ValidationErrors } from '@/validations/auth'

interface Props {
    label?: IFormField["label"];
    name?: IFormField["name"];
    checked?: boolean;
    error?: ValidationErrors;
    onClick?: () => void;
};

export default function CheckboxField({ label, name, onClick, checked }: Props) {
    return (
        <div className='flex items-center gap-2 text-accent'>
            <ShadcnCheckbox id={name} type='button' name={name} onClick={onClick} checked={checked} />
            <Label htmlFor={name} className='text-sm font-normal cursor-pointer'>{label}</Label>
        </div>
    )
}
