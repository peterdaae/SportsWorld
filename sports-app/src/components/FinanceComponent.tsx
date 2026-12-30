import { useContext, useState } from "react";
import { FinanceContext } from "../contexts/FinanceContext";
import type { IFinanceContext } from "../interfaces/IFinanceContext";
import { AthleteContext } from "../contexts/AthleteContext";
import type { IAthleteContext } from "../interfaces/IAthleteContext";
import { IMAGE_URL } from "../global";
import FinanceCard from "./FinanceCard";
import type { IAthlete } from "../interfaces/IAthlete";
import type { IFinance } from "../interfaces/IFinance";


function FinanceComponent() {

    /* Variables */
    const { finances, updateFinances } = useContext(FinanceContext) as IFinanceContext;
    const { athletes, updateAthlete } = useContext(AthleteContext) as IAthleteContext;
    const [loan, setLoan] = useState<string>("");

    //Simple error handling
    if (!finances) return <p>No finance available</p>
    if (!athletes) return <p>No available athletes</p>

    const [errorMessage, setErrorMessage] = useState<string>("")

    const unpurchased: IAthlete[] = athletes?.filter((athlete) => athlete.purchaseStatus === true) || [];

    const finance: IFinance = finances[0];

    /* Funcitons */
    const requestLoan = () => {
        //Parses string "loan" to INT
        const amount = parseInt(loan);

        if (!amount || amount < 0) {
            setErrorMessage("Please input an amount over 0!");
            return;
        };

        setErrorMessage("");

        updateFinances(finance.id, {
            moneyLeft: finance.moneyLeft + amount,
            numberOfPurchases: finance.numberOfPurchases,
            moneySpent: finance.moneySpent,
        });

        setLoan("");
    };


    //Handles purchase of avialable athletes, and updates the finance card and athlete.
    const buyAthlete = (athlete: any) => {

        if (finance.moneyLeft < athlete.price) return window.alert("Not enough money, maybe ask for a loan");

        updateAthlete(athlete.id, { ...athlete, purchaseStatus: false });

        updateFinances(
            finance.id, {
            moneyLeft: finance.moneyLeft - athlete.price,
            numberOfPurchases: finance.numberOfPurchases + 1,
            moneySpent: finance.moneySpent + athlete.price
        });
    };

    //UI for the finances page
    return (
        <div className="space-y-6 p-4">

            <h2 className="hidden sm:block text-xl font-bold sm:text-amber-50">Finance Overview</h2>
            <FinanceCard {...finance} />

            <div className="bg-slate-700 w-full sm:w-1/2 p-4 flex flex-col rounded-xl mx-auto shadow-lg border border-slate-600">
                <h3 className="m-3 font-semibold text-slate-100 text-xl text-center tracking-wide">
                    Request Loan
                </h3>

                <input
                    type="number"
                    min="0"
                    value={loan}
                    onChange={(e) => setLoan(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-500 bg-slate-800 text-slate-100 
                        px-3 py-2 focus:outline-none focus:ring-1"
                    placeholder="Amount"
                />
                <button
                    onClick={requestLoan}
                    className="px-4 py-2 mt-3 rounded-lg bg-emerald-600 hover:bg-emerald-400 text-amber-50 font-semibold shadow-md transition-colors">
                    Get Loan
                </button>

                {errorMessage && (
                    <p className="text-red-500 font-semibold mt-2">{errorMessage}</p>
                )}

            </div>

            <div className="bg-slate-700 p-4 border-slate-500 rounded-lg shadow-lg">
                <h3 className="font-semibold text-amber-50">Available Athletes</h3>

                {unpurchased.length === 0 && (
                    <p className="text-red-400 font-semibold mt-2">No athletes available for purchase</p>
                )}

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {unpurchased.map((athlete) => (
                        <div
                            key={athlete.id}
                            className="bg-slate-900 text-amber-50 rounded border-2 border-slate-600 p-3 flex flex-col items-center hover:shadow-lg hover:border-emerald-500"
                        >
                            <img
                                src={`${IMAGE_URL}/${athlete.imageUrl}`}
                                alt={athlete.name}
                                className="object-cover w-full h-60 sm:h-72 rounded"
                            />

                            <div className="flex flex-col flex-1 justify-center text-center">
                                <p className="font-bold">{athlete.name}</p>
                                <p>{athlete.gender}</p>
                                <p className={athlete.purchaseStatus ? "text-emerald-500 font-semibold" : "text-red-600 font-semibold"}>
                                    Status: {athlete.purchaseStatus ? "Available" : "Unavailable"}
                                </p>
                                <p className="font-sans text-lg font-semibold tabular-nums">Kr {athlete.price},-</p>
                            </div>

                            <button
                                onClick={() => buyAthlete(athlete)}
                                className="bg-emerald-500 font-semibold text-white px-3 py-1 m-4 rounded cursor-pointer justify-center"
                            >
                                Buy
                            </button>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default FinanceComponent;