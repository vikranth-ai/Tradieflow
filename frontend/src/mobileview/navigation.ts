import { createContext, useContext, useEffect } from "react";

export type MobilePage = "auth" | "dashboard" | "jobs" | "quotes" | "invoices" | "customers" | "calendar" | "settings";

export type NavigateFn = (page: MobilePage) => void;

export const NavigationContext = createContext<NavigateFn>(() => {});

export const BottomNavVisibilityContext = createContext<(visible: boolean) => void>(() => {});

export function useNavigate() {
    return useContext(NavigationContext);
}

export function useBottomNavVisibility(visible: boolean) {
    const setVisible = useContext(BottomNavVisibilityContext);
    useEffect(() => {
        setVisible(visible);
        return () => setVisible(true);
    }, [setVisible, visible]);
}
