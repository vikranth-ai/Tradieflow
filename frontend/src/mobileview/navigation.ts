import { createContext, useContext } from "react";

export type MobilePage = "auth" | "dashboard" | "jobs" | "quotes" | "invoices" | "customers" | "calendar" | "settings";

export type NavigateFn = (page: MobilePage) => void;

export const NavigationContext = createContext<NavigateFn>(() => {});

export function useNavigate() {
    return useContext(NavigationContext);
}
