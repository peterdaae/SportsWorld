import type { IFinance } from "./IFinance";

//This functions must be implemented in the corresponding context.
export interface IFinanceContext {
    finances: IFinance[] | null
    updateFinances: (financeId: number, updateFinance: Partial<IFinance>) => Promise<void>
}