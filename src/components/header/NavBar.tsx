"use client";
import { Routes } from "@/constant/enums";
import Link from "../link";
import { Button } from "../ui/button";
import { useState } from "react";
import { Menu, XIcon } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
// import AuthButtons from "./auth-buttons";
import LanguageSwitcher from "./LanguageSwitcher";
import { TTranslations } from "@/types/translations";
import AuthButtons from "./auth-buttons";
import { Session } from "next-auth";
import useClientSession from "@/hooks/useClientSession";
import { UserRole } from "@prisma/client";

export default function NavBar({ initialSession, translation }: { initialSession: Session | null, translation: TTranslations }) {
    const session = useClientSession(initialSession);
    const [openMenu, setOpenMenu] = useState<boolean>(false);

    const { locale } = useParams();
    // { id: crypto.randomUUID(), title: translation.login, href: `${Routes.AUTH}/${Pages.LOGIN}` },

    const Links = [
        { id: crypto.randomUUID(), title: translation.navbar.menu, href: Routes.MENU },
        { id: crypto.randomUUID(), title: translation.navbar.about, href: Routes.ABOUT },
        { id: crypto.randomUUID(), title: translation.navbar.contact, href: Routes.CONTACT },
    ];

    const pathname = usePathname();

    const isAdmin = session.data?.user.role === UserRole.ADMIN;

    return (
        <nav className="order-last lg:order-none">
            <Button variant="secondary" size="sm" className="lg:hidden" onClick={() => setOpenMenu(true)}>
                <Menu className="!w-6 !h-6" />
            </Button>
            <ul className={`${openMenu ? "left-0 z-50" : "-left-full"} fixed lg:static top-0 px-10 py-20 lg:p-0 bg-background lg:bg-transparent transition-all duration-200 h-full lg:h-auto flex-col lg:flex-row w-full lg:w-auto flex items-start lg:items-center gap-10`}>
                <Button variant="secondary" size="sm" className="absolute top-10 right-10 lg:hidden" onClick={() => setOpenMenu(false)}>
                    <XIcon className="!w-6 !h-6" />
                </Button>
                {Links.map((link) => (
                    <li key={link.id}>
                        <Link onClick={() => setOpenMenu(false)} href={`/${locale}/${link.href}`} className={`hover:text-primary duration-200 transition-colors font-semibold text-accent ${pathname.startsWith(`/${locale}/${link.href}`) ? "text-primary" : "text-accent"}`}>{link.title}</Link>
                    </li>
                ))}
                {session.data?.user && (
                    <li>
                        <Link href={isAdmin ? `/${locale}/${Routes.ADMIN}` : `/${locale}/${Routes.PROFILE}`} onClick={() => setOpenMenu(false)} className={`${pathname.startsWith(isAdmin ? `/${locale}/${Routes.ADMIN}` : `/${locale}/${Routes.PROFILE}`) ? "text-primary" : "text-accent"} hover:text-primary duration-200 transition-colors font-semibold`}>{isAdmin ? translation.navbar.admin : translation.navbar.profile}</Link>
                    </li>
                )}
                <li className="lg:hidden flex flex-col gap-4">
                    <div onClick={() => setOpenMenu(false)}>
                        <AuthButtons translation={translation} initialSession={initialSession} />
                    </div>
                    <LanguageSwitcher />
                </li>
            </ul>
        </nav>
    )
}
