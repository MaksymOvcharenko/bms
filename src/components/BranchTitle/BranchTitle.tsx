"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import type { Locale } from "@/config/i18n";
import type { BranchKey } from "@/config/contact";
import { useSelectedBranch } from "@/hooks/useSelectedBranch";

const titles: Record<Locale, Record<BranchKey, string>> = {
  pl: {
    krakow: "BLS Service — niezależny serwis BMW, MINI i Rolls-Royce w Krakowie",
    warsaw: "BLS Service — niezależny serwis BMW, MINI i Rolls-Royce w Warszawie",
  },
  uk: {
    krakow: "BLS Service — незалежний сервіс BMW, MINI та Rolls-Royce у Кракові",
    warsaw: "BLS Service — незалежний сервіс BMW, MINI та Rolls-Royce у Варшаві",
  },
  en: {
    krakow: "BLS Service — independent BMW, MINI and Rolls-Royce service in Kraków",
    warsaw: "BLS Service — independent BMW, MINI and Rolls-Royce service in Warsaw",
  },
};

export default function BranchTitle() {
  const locale = useLocale() as Locale;
  const selectedBranch = useSelectedBranch();

  useEffect(() => {
    document.title = titles[locale][selectedBranch];
  }, [locale, selectedBranch]);

  return null;
}
