const preferenceKey = "story-zenic.background-motion";
let pausedWithoutStorage = false;

export function getBackgroundPaused() {
  try {
    return window.localStorage.getItem(preferenceKey) === "paused";
  } catch {
    return pausedWithoutStorage;
  }
}

export function subscribeToBackgroundMotion(listener: () => void) {
  window.addEventListener(preferenceKey, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(preferenceKey, listener);
    window.removeEventListener("storage", listener);
  };
}

export function toggleBackgroundMotion() {
  pausedWithoutStorage = !getBackgroundPaused();
  try {
    window.localStorage.setItem(preferenceKey, pausedWithoutStorage ? "paused" : "enabled");
  } catch {
    // The current tab can still pause motion when storage is unavailable.
  }
  window.dispatchEvent(new Event(preferenceKey));
}

export function getInitialBackgroundPaused() {
  return false;
}
