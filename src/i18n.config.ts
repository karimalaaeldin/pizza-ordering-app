import { Languages } from "./constant/enums";

export type LanguageType = Languages.AR | Languages.EN;

type i18nType = {
    defaultLocale: LanguageType;
    locales: LanguageType[]
}

export const i18n: i18nType = {
    defaultLocale: Languages.AR,
    locales: [Languages.AR, Languages.EN]
}

export type Locale = (typeof i18n)['locales'][number]