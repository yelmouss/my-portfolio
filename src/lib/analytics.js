"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import * as CookieConsent from "vanilla-cookieconsent";

export function trackContactClick(method) {
  if (!CookieConsent.acceptedCategory("analytics")) return;

  sendGTMEvent({
    event: "contact_click",
    contact_method: method,
  });
}
