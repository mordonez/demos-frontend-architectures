export function usePreferencesViewModel(
  data: { theme: "light" | "dark"; notifications: boolean },
  setData: (k: "theme" | "notifications", v: "light" | "dark" | boolean) => void
) {
  return {
    theme: data.theme,
    setTheme: (v: "light" | "dark") => setData("theme", v),
    notifications: data.notifications,
    setNotifications: (v: boolean) => setData("notifications", v),
    isValid: true as const,
  };
}
