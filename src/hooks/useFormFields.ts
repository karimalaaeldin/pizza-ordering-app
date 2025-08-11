import { Pages, Routes } from "@/constant/enums";
import { IFormField, IFormFieldsVariables } from "@/types/app";
import { TTranslations } from "@/types/translations";


interface Props extends IFormFieldsVariables {
    translations: TTranslations
}


const useFormFields = ({ slug, translations }: Props) => {  //slug: name of page Route
    const loginFields = (): IFormField[] => [
        {
            name: "email",
            label: translations.auth.login.email.label,
            type: "email",
            placeholder: translations.auth.login.email.placeholder,
            autoFocus: true
        },
        {
            name: "password",
            label: translations.auth.login.password.label,
            type: "password",
            placeholder: translations.auth.login.password.placeholder
        }
    ]
    const signUpFields = (): IFormField[] => [
        {
            name: "name",
            label: translations.auth.signUp.name.label,
            type: "text",
            placeholder: translations.auth.signUp.name.placeholder,
            autoFocus: true
        },
        {
            name: "email",
            label: translations.auth.signUp.email.label,
            type: "email",
            placeholder: translations.auth.signUp.email.placeholder,
            autoFocus: true
        },
        {
            name: "password",
            label: translations.auth.signUp.password.label,
            type: "password",
            placeholder: translations.auth.signUp.password.placeholder
        },
        {
            name: "confirmPassword",
            label: translations.auth.signUp.confirmPassword.label,
            type: "password",
            placeholder: translations.auth.signUp.confirmPassword.placeholder
        }
    ]
    const profileFields = (): IFormField[] => [
        {
            name: "name",
            label: translations.profile.form.name.label,
            type: "text",
            placeholder: translations.profile.form.name.placeholder,
        },
        {
            name: "email",
            label: translations.profile.form.email.label,
            type: "email",
            placeholder: translations.profile.form.email.placeholder,
        },
        {
            name: "phone",
            label: translations.profile.form.phone.label,
            type: "text",
            placeholder: translations.profile.form.phone.placeholder
        },
        {
            name: "streetAddress",
            label: translations.profile.form.address.label,
            type: "text",
            placeholder: translations.profile.form.address.placeholder
        },
        {
            name: "postalCode",
            label: translations.profile.form.postalCode.label,
            type: "text",
            placeholder: translations.profile.form.postalCode.placeholder
        },
        {
            name: "city",
            label: translations.profile.form.city.label,
            type: "text",
            placeholder: translations.profile.form.city.placeholder
        },
        {
            name: "country",
            label: translations.profile.form.country.label,
            type: "text",
            placeholder: translations.profile.form.country.placeholder
        },
    ]
    const addProductFields = (): IFormField[] => [
        {
            name: "name",
            label: translations.admin["menu-items"].form.name.label,
            type: "text",
            placeholder: translations.admin["menu-items"].form.name.placeholder,
        },
        {
            name: "description",
            label: translations.admin["menu-items"].form.description.label,
            type: "text",
            placeholder: translations.admin["menu-items"].form.description.placeholder,
        },
        {
            name: "basePrice",
            label: translations.admin["menu-items"].form.basePrice.label,
            type: "text",
            placeholder: translations.admin["menu-items"].form.basePrice.placeholder
        }
    ]


    const getFormFields = (): IFormField[] => {
        switch (slug) {
            case Pages.LOGIN:
                return loginFields()
            case Pages.SIGNUP:
                return signUpFields()
            case Routes.PROFILE:
                return profileFields()
            case `/${Routes.ADMIN}/${Pages.MENU_ITEMS}`:
                return addProductFields()
            default:
                return []
        }
    };

    return {
        getFormFields,
    }
}

export default useFormFields