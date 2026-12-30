import type React from "react";
import type { IFinance } from "../interfaces/IFinance";



interface FinanceCardProps extends IFinance {
    children?: React.ReactNode
};

function FinanceCard({ moneyLeft, numberOfPurchases, moneySpent }: FinanceCardProps) {

    // UI for finance card, to be reused.
    return (
        <div className="w-full">
            <div className="grid grid-cols-1 gap-4 sm:table pt-6 sm:pt-0 text-amber-50 text-2xl w-full border-none border-collapse rounded-lg">
                <div className="sm:table-row border-b sm:border-none text-center">
                    <div className="p-4 sm:table-cell">
                        <div>Current Balance</div>
                        <div className="font-bold">{moneyLeft}</div>
                    </div>

                    <div className="p-4 sm:table-cell">
                        <div>Total Purchases</div>
                        <div className="font-bold">{numberOfPurchases}</div>
                    </div>

                    <div className="p-4 sm:table-cell">
                        <div>Balance Spent</div>
                        <div className="font-bold">{moneySpent}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FinanceCard;

