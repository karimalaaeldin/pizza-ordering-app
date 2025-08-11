import "server-only";

import { Locale } from '@/i18n.config';
import { Languages } from "@/constant/enums";

const dictionaries = {
    ar: () => import("../dictionaries/ar.json").then((model) => model.default),
    en: () => import("../dictionaries/en.json").then((model) => model.default),
};

const getTrans = async (locale: Locale) => {
    return locale === Languages.AR ? dictionaries.ar() : dictionaries.en();
}

export default getTrans;