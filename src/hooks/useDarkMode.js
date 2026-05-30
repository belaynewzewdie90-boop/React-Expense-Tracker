import { useEffect } from "react";
import useLocalStorage from "./useLocalStorage";

export default function useDarkMode() {
  const [enabled, setEnabled] = useLocalStorage("dark_theme", false);

  useEffect(() => {
    const className = "dark";
    const bodyClass = window.document.documentElement.classList;

    if (enabled) {
      bodyClass.add(className);
    } else {
      bodyClass.remove(className);
    }
  }, [enabled]);

  return [enabled, setEnabled];
}
