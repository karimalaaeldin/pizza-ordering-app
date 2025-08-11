export interface IOption {
    label: string;
    value: string;
}
export interface IFormField {
    id?: string;
    name: string;
    label?: string;
    type:
    | "text"
    | "email"
    | "password"
    | "number"
    | "date"
    | "time"
    | "datetime-local"
    | "checkbox"
    | "radio"
    | "select"
    | "hidden"
    | "textarea";
    placeholder?: string;
    disabled?: boolean;
    autoFocus?: boolean;
    options?: IOption;
    defaultValue?: string;
    readOnly?: boolean;
}
export interface IFormFieldsVariables {
    slug: string;
}