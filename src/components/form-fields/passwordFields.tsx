import React, { useState } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Languages } from '@/constant/enums';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useParams } from "next/navigation";
import { IFormField } from '@/types/app';
import { ValidationErrors } from '@/validations/auth';

interface Props extends IFormField {
    error: ValidationErrors
};

interface IState {
    showPassword: boolean
};

const INITIAL_STATE: IState = { showPassword: false };

export default function PasswordField({ label, name, placeholder, disabled, autoFocus, error, defaultValue }: Props) {
    const [state, setState] = useState(INITIAL_STATE);
    const { showPassword } = state;
    const { locale } = useParams();

    const handleClickShowPassword = () =>
        setState((prevState) => ({
            ...prevState,
            showPassword: !prevState.showPassword,
        }));

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };
    return (
        <div className='space-y-2'>
            <Label htmlFor={name} className='text-black mb-2 capitalize'>{label}</Label>
            <div className='flex items-center relative'>

                <Input type={showPassword ? "text" : "password"} placeholder={placeholder} disabled={disabled} autoFocus={autoFocus} name={name} id={name} defaultValue={defaultValue} />
                <button type='button' onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} className={`absolute ${locale === Languages.AR ? "left-3" : "right-3"}`}>
                    {showPassword ? (
                        <EyeOffIcon className='w-4 h-4' />
                    ) : (
                        <EyeIcon className='w-4 h-4' />
                    )}
                </button>
            </div>

            {error && error[name] && (
                <p className={`text-accent mt-2 text-sm font-medium ${error[name] ? "text-destructive" : ""}`}> {error[name]} </p>
            )}
        </div>
    )
}
