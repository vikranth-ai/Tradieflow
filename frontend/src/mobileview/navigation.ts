import { createContext, useContext } from "react";

export type MobilePage = "auth" | "dashboard" | "jobs" | "quotes" | "customers" | "settings";

export type NavigateFn = (page: MobilePage) => void;

export const NavigationContext = createContext<NavigateFn>(() => {});

export function useNavigate() {
    return useContext(NavigationContext);
}
