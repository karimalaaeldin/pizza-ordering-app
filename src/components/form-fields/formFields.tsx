import { InputTypes } from "@/constant/enums";
import { IFormField } from "@/types/app";
import React from "react";
import TextField from "./textField";
import CheckboxField from "./checkBox";
import PasswordField from "./passwordFields";
import { ValidationErrors } from "@/validations/auth";

interface Props extends IFormField {
  error: ValidationErrors;
  checked?: boolean;
  onClick?: () => void;
}

export default function FormFields(props: Props) {
  const { type } = props;
  const renderField = (): React.ReactNode => {
    if (type === InputTypes.EMAIL || type === InputTypes.TEXT) {
      return <TextField {...props} />;
    }
    if (type === InputTypes.PASSWORD) {
      return <PasswordField {...props} />;
    }
    if (type === InputTypes.CHECKBOX) {
      return <CheckboxField {...props} />;
    }
    return <TextField {...props} />;
  };
  return <>{renderField()}</>;
}
