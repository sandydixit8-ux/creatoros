"use client";

import { useEffect } from "react";
import { useConsent } from "@/lib/use-consent";

// Chatzy's widget loader reads `document.currentScript || .chatzy_widget_script`
// and uses the script element's `id` as the chatbot id, so the id must stay as-is.
const CHATZY_CSS_ID = "chatzy-widget-css";
const CHATZY_SCRIPT_ID = "86678706-6540-4d70-8e3a-a5f8b77ef578";
const CHATZY_CSS_URL =
  "https://cdn.chatzy.ai/icons/5ab07987-b5db-477c-82ff-1287e0883acb";
const CHATZY_SCRIPT_URL =
  "https://cdn.chatzy.ai/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c";

type ChatzyWindow = Window & {
  __CHATZY_WIDGET_LOADED__?: boolean;
};

/**
 * Consent-gated Chatzy support chat.
 *
 * The widget sends the visitor's current URL to api.chatzy.ai / app.chatzy.ai
 * and mounts a sandbox-permissive iframe with microphone permission, so it is
 * only loaded after the visitor grants analytics consent — the same gate used
 * by ThirdPartyTags. Withdrawal unmounts the shadow host and resets the
 * loader's guard so a later consent grant can re-initialize it.
 */
export function ChatzyWidget() {
  const { analyticsAllowed } = useConsent();

  useEffect(() => {
    const w = window as ChatzyWindow;

    if (!analyticsAllowed) {
      document.getElementById("chatzy-shadow-host")?.remove();
      document.getElementById(CHATZY_SCRIPT_ID)?.remove();
      w.__CHATZY_WIDGET_LOADED__ = false;
      return;
    }

    if (!document.getElementById(CHATZY_CSS_ID)) {
      const link = document.createElement("link");
      link.id = CHATZY_CSS_ID;
      link.rel = "stylesheet";
      link.href = CHATZY_CSS_URL;
      document.head.appendChild(link);
    }

    if (document.getElementById(CHATZY_SCRIPT_ID)) return;

    const script = document.createElement("script");
    script.id = CHATZY_SCRIPT_ID;
    script.className = "chatzy_widget_script";
    script.src = CHATZY_SCRIPT_URL;
    script.defer = true;
    script.async = false;
    document.body.appendChild(script);
  }, [analyticsAllowed]);

  return null;
}
