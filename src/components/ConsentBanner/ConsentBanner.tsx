"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import styles from "./ConsentBanner.module.css";

type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
    gtag?: (...args: unknown[]) => void;
  }
}

function updateGoogleConsent(choice: ConsentChoice) {
  const consent = {
    ad_storage: choice,
    analytics_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  };

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", consent);
  } else {
    window.dataLayer.push(
      ["consent", "update", consent] as unknown as Record<string, any>,
    );
  }

  window.dataLayer.push({
    event: "consent_update",
    consent_choice: choice,
  });
}

export default function ConsentBanner() {
  const t = useTranslations("ConsentBanner");
  const [isOpen, setIsOpen] = useState(false);
  const [hasChoice, setHasChoice] = useState(false);

  useEffect(() => {
    const savedChoice = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    const choiceExists = savedChoice === "granted" || savedChoice === "denied";

    setHasChoice(choiceExists);
    setIsOpen(!choiceExists);
  }, []);

  const saveChoice = (choice: ConsentChoice) => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    updateGoogleConsent(choice);
    setHasChoice(true);
    setIsOpen(false);
  };

  return (
    <>
      {isOpen ? (
        <aside
          className={styles.banner}
          role="dialog"
          aria-labelledby="consent-title"
          aria-describedby="consent-description"
        >
          <div className={styles.content}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}>BLS SERVICE</p>
              <h2 id="consent-title" className={styles.title}>{t("title")}</h2>
              <p id="consent-description" className={styles.description}>
                {t("description")}{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("privacy_link")}
                </a>
              </p>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.reject}
                onClick={() => saveChoice("denied")}
              >
                {t("reject")}
              </button>
              <button
                type="button"
                className={styles.accept}
                onClick={() => saveChoice("granted")}
              >
                {t("accept")}
              </button>
            </div>
          </div>
        </aside>
      ) : hasChoice ? (
        <button
          type="button"
          className={styles.settings}
          onClick={() => setIsOpen(true)}
          aria-label={t("settings")}
        >
          {t("settings")}
        </button>
      ) : null}
    </>
  );
}
