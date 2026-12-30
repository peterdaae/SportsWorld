import type React from "react";
import { createContext, useEffect, useState } from "react";
import type { IFinance } from "../interfaces/IFinance";
import financeService from "../services/financeService";
import type { IFinanceContext } from "../interfaces/IFinanceContext";
export const FinanceContext = createContext<IFinanceContext | null>(null);

interface FinanceProviderProps {
    children: React.ReactNode
}

export const FinanceProvider = ({ children }: FinanceProviderProps) => {
    const [finances, setFinances] = useState<IFinance[]>([]);

    //Fetches all finances from API
    const fetchFinances = async () => {
        try {
            const data = await financeService.getAll()
            setFinances(data)
        } catch (error) {
            console.error("Failed to fetch finances:", error)
        } 
    };

        useEffect(() => {
        fetchFinances();
    }, []);

    const updateFinances = async (financeId: number, updatedFinance: Partial<IFinance>) => {
        
        try {
            const updated = await financeService.updateFinanceApi(financeId, updatedFinance);
            setFinances((prev) => 
                prev.map((finance) => finance.id === financeId ? { ...finance, ...updated} : finance)
            );
        } catch (error) {
            console.error("Failed to update Finance:", error)
        };
    };

    return (
        <FinanceContext.Provider value = {{finances, updateFinances}}>
            {children}
        </FinanceContext.Provider>
    )
};



