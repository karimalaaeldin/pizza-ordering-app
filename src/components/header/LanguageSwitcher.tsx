"use client"
import { useParams, usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Languages } from "@/constant/enums";
import { alexandria, roboto } from "@/lib/font";


export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const { locale } = useParams();

    const switchLanguage = (newLocale: string) => {
        const path = pathname?.replace(`/${locale}`, `/${newLocale}`) ?? `/${newLocale}`;
        router.push(path);
    };

    return (
        <div className="flex">
            {locale === Languages.AR ? (
                <Button
                    variant="outline"
                    onClick={() => switchLanguage(Languages.EN)}
                    className={`${roboto.className} hover:bg-primary hover:text-white`}
                >
                    English
                </Button>
            ) : (
                <Button
                    variant="outline"
                    onClick={() => switchLanguage(Languages.AR)}
                    className={`${alexandria.className} hover:bg-primary hover:text-white`}
                >
                    العربية
                </Button>
            )}
        </div>
    );
};