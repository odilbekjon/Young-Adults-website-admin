import uz from "./locales/uz";
import ru from "./locales/ru";
import en from "./locales/en";
import { useSettings } from "../context/SettingsContext";

const translations: Record<string, Record<string, string>> = { uz, ru, en };

export function useT() {
  const { lang } = useSettings();
  function t(key: string) {
    return translations[lang]?.[key] || translations.uz[key] || key;
  }
  return { t };
}
