"use client";

import { useEffect, useRef } from "react";
import type { BranchKey } from "@/config/contact";
import {
  BRANCH_CHANGED_EVENT,
  BRANCH_STORAGE_KEY,
  branchFromPathname,
} from "@/hooks/useSelectedBranch";

const GTM_IDS: Record<BranchKey, string> = {
  krakow: "GTM-MTN9TZKH",
  warsaw: "GTM-NPDMMV9Q",
};

declare global {
  interface Window {
    dataLayer: Record<string, any>[];
  }
}

function readStoredBranch(): BranchKey | null {
  const branchFromUrl = branchFromPathname(window.location.pathname);
  if (branchFromUrl) return branchFromUrl;

  const branch = window.localStorage.getItem(BRANCH_STORAGE_KEY);
  return branch === "krakow" || branch === "warsaw" ? branch : null;
}

function loadGtm(branch: BranchKey) {
  const containerId = GTM_IDS[branch];
  const script = document.createElement("script");

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  script.id = "branch-gtm";
  script.async = true;
  script.dataset.containerId = containerId;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
  document.head.appendChild(script);
}

export default function BranchGtm() {
  const loadedBranch = useRef<BranchKey | null>(null);

  useEffect(() => {
    const syncGtm = () => {
      const branch = readStoredBranch();
      if (!branch) return;

      if (loadedBranch.current && loadedBranch.current !== branch) {
        window.location.reload();
        return;
      }

      if (document.getElementById("branch-gtm")) {
        loadedBranch.current = branch;
        return;
      }

      loadGtm(branch);
      loadedBranch.current = branch;
    };

    syncGtm();
    window.addEventListener(BRANCH_CHANGED_EVENT, syncGtm);
    window.addEventListener("storage", syncGtm);

    return () => {
      window.removeEventListener(BRANCH_CHANGED_EVENT, syncGtm);
      window.removeEventListener("storage", syncGtm);
    };
  }, []);

  return null;
}
