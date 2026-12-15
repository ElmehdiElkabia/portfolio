import { createContext, useContext } from "react";

export const ThemeContext = createContext({ theme: "dark", setTheme: () => {}, toggle: () => {} });

export const useTheme = () => useContext(ThemeContext);
