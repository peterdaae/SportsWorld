import { useContext, useEffect, useState } from "react";
import { AthleteContext } from "../contexts/AthleteContext";
import type { IAthlete } from "../interfaces/IAthlete";
import AthleteCard from "./AthleteCard";
import type { IAthleteContext } from "../interfaces/IAthleteContext";


function AthleteList() {

    /* Variables */
    const { athletes } = useContext(AthleteContext) as IAthleteContext
    const [query, setQuery] = useState("");
    const [filterStatus, setFilterStatus] = useState<"all" | "male" | "female" | "other">("all");
    const [availableStatus, setAvailableStatus] = useState<"all" | "available" | "unavailable">("all");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [allAthletes, setAllAthletes] = useState<IAthlete[]>([]);
    const [filteredAthletes, setFilterdAthletes] = useState<IAthlete[]>([]);

    /* Useeffect updates everytime athletes is updated */
    useEffect(() => {
        setAllAthletes(athletes || []);
        setFilterdAthletes(athletes || []);
    }, [athletes]);

    /* Logic to update the list everytime any filters are chosen */
    useEffect(() => {
        let updatedAthletes = [...allAthletes];

        // Filter by name, inspired on code from classes
        updatedAthletes = updatedAthletes.filter((athlete) =>
            athlete.name.toLowerCase().includes(query.toLowerCase()));

        if (filterStatus === "male") {
            updatedAthletes = updatedAthletes.filter((athletes) => athletes.gender === "Male");
        } else if (filterStatus === "female") {
            updatedAthletes = updatedAthletes.filter((athletes) => athletes.gender === "Female");
        } else if (filterStatus === "other") {
            updatedAthletes = updatedAthletes.filter((athletes) => athletes.gender === "Other");
        };

        if (availableStatus === "available") {
            updatedAthletes = updatedAthletes.filter((athletes) => athletes.purchaseStatus);
        } else if (availableStatus === "unavailable") {
            updatedAthletes = updatedAthletes.filter((athletes) => !athletes.purchaseStatus);
        }

        // Sort by age, inspired on code from classes
        updatedAthletes.sort((a, b) =>
            sortOrder === "asc" ? a.price - b.price : b.price - a.price);

        setFilterdAthletes(updatedAthletes);

    }, [query, filterStatus, availableStatus, sortOrder, allAthletes]);

    // Easy error handling to check if there are athletes in the list
    if (!athletes || athletes.length == 0) {
        return (
            <div className="flex justify-center">
                <p className="text-red-500 p-5 bg-slate-700 rounded-2xl shadow">No athletes in list</p>
            </div>
        )
    }

    // UI for Athlete list
    return (
        <div className="p-4">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-4 pl-4 pr-4 text-amber-50">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="border p-2 rounded"
                />
                <select
                    value={availableStatus}
                    onChange={(e) => setAvailableStatus(e.target.value as "all" | "available" | "unavailable")}
                    className="border p-2 rounded"
                >
                    <option value="all">All Availability</option>
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                </select>
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as "all" | "male" | "female")}
                    className="border p-2 rounded"
                >
                    <option value="all">All Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                    className="border p-2 rounded"
                >
                    <option value="asc">Sort by Price: Low → High</option>
                    <option value="desc">Sort by Price: High → Low</option>
                </select>
            </div>
            <div className="grid m-4 gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredAthletes?.map((a: IAthlete) => (
                    <div key={a.id} className="rounded-xl bg-slate-700 hover:shadow-lg border-2 border-slate-700 hover:border-emerald-500">
                        <AthleteCard {...a}></AthleteCard>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default AthleteList;