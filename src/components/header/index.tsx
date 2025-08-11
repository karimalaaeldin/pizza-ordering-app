import { Routes } from "@/constant/enums";
import Link from "../link";
import NavBar from "./NavBar";
import CartButton from "./cartButton";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import LanguageSwitcher from "./LanguageSwitcher";
import AuthButtons from "./auth-buttons";
import { getServerSession } from "next-auth";
import { authOptions } from "@/server/auth";

export default async function index() {
    const locale = await getCurrentLocale();
    const translation = await getTrans(locale);
    const initialSession = await getServerSession(authOptions);

    return (
        <header className="py-4 md:py-6">
            <div className="container flex items-center justify-between gap-6 lg:gap-10">
                <Link href={`/${locale}/${Routes.ROOT}`} className="text-primary font-semibold text-2xl">🍕 {translation.logo}</Link>
                <NavBar translation={translation} initialSession={initialSession} />
                <div className="flex items-center gap-6 flex-1 justify-end">
                    <div className="hidden lg:flex lg:items-center lg:gap-6">
                        <AuthButtons translation={translation} initialSession={initialSession} />
                        <LanguageSwitcher />
                    </div>
                    <CartButton locale={locale} />
                </div>
            </div>
        </header>
    )
}
