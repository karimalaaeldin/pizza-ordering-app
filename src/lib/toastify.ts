import { Bounce, toast } from "react-toastify";

export const notifySuccess = (msg: string, className?: string) => toast.success(`${msg}`, {
    position: "top-center",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    closeButton: false,
    transition: Bounce,
    className: className
});
export const notifyError = (msg: string, className?: string) => toast.error(`${msg}`, {
    position: "top-center",
    autoClose: 3000,
    // autoClose: false,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    closeButton: false,
    transition: Bounce,
    className: className
});