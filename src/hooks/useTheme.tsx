import React, {createContext, ReactNode, useContext, useEffect, useState} from 'react'
import {useColorScheme} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ColorScheme {
    bg: string;
    surface: string;
    text: string;
    textMuted: string;
    border: string;
    primary: string;
    success: string;
    warning: string;
    danger: string;
    shadow: string;
    gradients: {
        background: [string, string];
        surface: [string, string];
        primary: [string, string];
        success: [string, string];
        warning: [string, string];
        danger: [string, string];
        muted: [string, string];
        empty: [string, string];
    };
    backgrounds: {
        input: string;
        editInput: string;
    };
    statusBarStyle: "light-content" | "dark-content";
}

// Açık tema: deniz mavisi tonları
const lightColors: ColorScheme = {
    bg: "#f0f9ff",
    surface: "#ffffff",
    text: "#0f172a",
    textMuted: "#64748b",
    border: "#cbd5e1",
    primary: "#0284c7",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444",
    shadow: "#000000",
    gradients: {
        background: ["#f0f9ff", "#e0f2fe"],
        surface: ["#ffffff", "#f8fafc"],
        primary: ["#0ea5e9", "#0369a1"],
        success: ["#10b981", "#059669"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#9ca3af", "#6b7280"],
        empty: ["#e0f2fe", "#bae6fd"],
    },
    backgrounds: {
        input: "#ffffff",
        editInput: "#ffffff",
    },
    statusBarStyle: "dark-content" as const,
};

// Karanlık tema: gece denizi tonları
const darkColors: ColorScheme = {
    bg: "#020617",
    surface: "#0f172a",
    text: "#f1f5f9",
    textMuted: "#94a3b8",
    border: "#1e3a5f",
    primary: "#38bdf8",
    success: "#34d399",
    warning: "#fbbf24",
    danger: "#f87171",
    shadow: "#000000",
    gradients: {
        background: ["#020617", "#0c1e33"],
        surface: ["#0f172a", "#1e293b"],
        primary: ["#0ea5e9", "#0369a1"],
        success: ["#10b981", "#059669"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#374151", "#4b5563"],
        empty: ["#1e293b", "#334155"],
    },
    backgrounds: {
        input: "#0f172a",
        editInput: "#020617",
    },
    statusBarStyle: "light-content" as const,
};

interface ThemeContextType{
    isDarkMode: boolean;
    toggleDarkMode: () => void;
    colors : ColorScheme;
}

const ThemeContext = createContext<undefined | ThemeContextType>(undefined)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    // Kayıtlı tercih yoksa telefonun temasıyla başla
    const sistemTemasi = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(sistemTemasi === "dark");

    useEffect(() => {
        // Kullanıcının kaydettiği tercihi oku
        AsyncStorage.getItem("darkMode").then((value) => {
            if (value !== null) setIsDarkMode(JSON.parse(value));
        });
    }, []);

    const toggleDarkMode = async () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        await AsyncStorage.setItem("darkMode", JSON.stringify(newMode));
    };

    const colors = isDarkMode ? darkColors : lightColors;

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

const useTheme = () => {
    const context = useContext(ThemeContext);
    if(context === undefined){
        throw new Error("useTheme, ThemeProvider ile kullanılmalıdır!")
    }
    return context;
}
export default useTheme
