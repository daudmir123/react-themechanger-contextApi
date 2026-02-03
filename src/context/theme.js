import { createContext, useContext } from "react";
// Create context
export const ThemeContext = createContext({
    themeMode: "light",
    darkMode: () => { },
    lightMode: () => { }
})
// create provider
export const ThemeProvider = ThemeContext.Provider

// create customhook with usecontext
export default function useTheme() {
    return useContext(ThemeContext)
}
// export const useTheme = useContext(ThemeContext)
