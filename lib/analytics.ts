export function trackEvent(eventName: string, properties: Record<string, string> = {}) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent("first-china-trip:event", { detail: { eventName, properties } }),
  );

  if (process.env.NODE_ENV !== "production") {
    console.log("[analytics]", eventName, properties);
  }
}
