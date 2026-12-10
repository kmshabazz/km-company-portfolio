"use client";

import { useEffect } from "react";
import { track } from "../contact-form";

/** Fires generate_lead once per arrival on /thanks after a confirmed FormSubmit submission. */
export function LeadEvent() {
 useEffect(() => {
  const params = new URLSearchParams(location.search);
  const source = params.get("source");
  if (!source) return;
  track("generate_lead", { form_source: source, service_focus: params.get("focus") || "not_selected" });
  history.replaceState(null, "", "/thanks");
 }, []);
 return null;
}
