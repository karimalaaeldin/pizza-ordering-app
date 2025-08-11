"use client";

import { signOut } from "next-auth/react";
import { Button } from "../ui/button";
import { TTranslations } from "@/types/translations";
import { Pages, Routes } from "@/constant/enums";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Session } from "next-auth";
import useClientSession from "@/hooks/useClientSession";


export default function AuthButtons({ initialSession, translation }: { initialSession: Session | null, translation: TTranslations }) {
    const session = useClientSession(initialSession);
    const router = useRouter();
    const pathname = usePathname();
    const { locale } = useParams();

    return (
        <div>
            {session.data?.user && (
                <div className="flex items-center gap-10">
                    <Button className="!px-8 !rounded-full" size={"lg"} onClick={() => signOut()}>{translation.navbar.signOut}</Button>
                </div>
            )}

            {!session.data?.user && <div className="flex items-center gap-6">
                <Button
                    className={`${pathname.startsWith(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`) ? "text-primary" : "text-accent"} hover:text-primary duration-200 transition-colors font-semibold hover:no-underline !px-0`}
                    size="lg"
                    variant="link"
                    onClick={() => router.push(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`)}
                >
                    {translation.navbar.login}
                </Button>
                <Button
                    className="!px-8 !rounded-full"
                    size="lg"
                    onClick={() => router.push(`/${locale}/${Routes.AUTH}/${Pages.SIGNUP}`)}
                >
                    {translation.navbar.register}
                </Button>
            </div>}
        </div>
    )
}
