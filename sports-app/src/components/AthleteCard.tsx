import type { IAthlete } from "../interfaces/IAthlete";
import { IMAGE_URL } from "../global";
import { useContext, useState } from "react";
import { AthleteContext } from "../contexts/AthleteContext";
import type { IAthleteContext } from "../interfaces/IAthleteContext";


interface AthleteCardProps extends IAthlete {
    children?: React.ReactNode
}

function AthleteCard({ id, name, gender, price, imageUrl, purchaseStatus }: AthleteCardProps) {

    /* Variables */
    const { updateAthlete, deleteAthlete } = useContext(AthleteContext) as IAthleteContext
    const [editing, setEditing] = useState<boolean>(false);
    const [newName, setNewName] = useState<string>("");
    const [newGender, setNewGender] = useState<string>("Male");
    const [newPrice, setNewPrice] = useState<number>(0);
    const [newImageUrl, setNewImageUrl] = useState<string>("");
    const [newImageFile, setNewImageFile] = useState<File | undefined>(undefined);
    const [newPurchaseStatus, setNewPurchaseStatus] = useState<boolean>(false);

    /* Functions */
    //This functiton handles file selection and store both file name and data
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {

            setNewImageUrl(file.name);
            setNewImageFile(file);
        }
    };

    // Handles updated athlete after user presses edit button.
    const handleSave = () => {

        const updatedAthlete: Partial<IAthlete> = {
            name: newName,
            gender: newGender,
            price: newPrice,
            imageUrl: newImageUrl,
            purchaseStatus: newPurchaseStatus
        }

        updateAthlete(id, updatedAthlete, newImageFile)
        setEditing(false);
    }

    //UI for all athletes card
    return (
        <div>
            <div className="m-1 rounded-2xl flex flex-col">
                {/* If is editing show UI for update, else show general UI */}
                {editing ? (
                    <div className="space-y-2 text-white">
                        <input
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="border p-1 w-full text-amber-50"
                        />
                        <select
                            value={newGender}
                            onChange={(e) => setNewGender(e.target.value)}
                        >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>

                        </select>
                        <input
                            type="number"
                            value={newPrice}
                            onChange={(e) => setNewPrice(Number(e.target.value))}
                            className="border p-1 w-full text-amber-50"
                        />
                        <select
                            value={newPurchaseStatus ? "available" : "unavailable"}
                            onChange={(e) => setNewPurchaseStatus(e.target.value === "available")}
                            className="border p-1 w-full text-amber-50"
                        >
                            <option value="available">Available</option>
                            <option value="unavailable">Unavailable</option>
                        </select>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="border border-gray-300 rounded-md p-2 w-full"
                        />

                        {/* Show filename */}
                        {newImageUrl && (
                            <p className="text-sm text-gray-600">Chosen file: {newImageUrl}</p>
                        )}
                        <button
                            onClick={handleSave}
                            className="px-3 py-1 bg-emerald-500 text-amber-50 rounded"
                        >
                            Save
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-center p-2">
                            <img src={`${IMAGE_URL}/${imageUrl}`} alt={name}
                                className="rounded-full h-70 w-70"

                            />
                        </div>

                        <div className="flex flex-col m-2 text-center text-amber-50 justify-center">
                            <p className="font-bold">{name}</p>
                            <p>{newGender}</p>
                            <p className={purchaseStatus ? "text-emerald-500" : "text-red-500"}>
                                Status: {purchaseStatus ? "Available" : "Unavailable"}
                            </p>
                            <p>{price},-</p>
                            <div className="flex justify-center">
                                <button
                                    onClick={() => {
                                        {/* Sets all values to be the same as the Athlete chosen */}
                                        setNewName(name);
                                        setNewGender(gender);
                                        setNewPrice(price);
                                        setNewPurchaseStatus(purchaseStatus);
                                        setNewImageUrl(imageUrl ? imageUrl : "");
                                        setEditing(true);
                                    }}
                                    className="px-3 p-1 m-2 bg-emerald-600 text-amber-50 font-semibold rounded cursor-pointer"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => void deleteAthlete(id)}
                                    className="bg-red-500 text-amber-50 font-semibold p-1 m-2 rounded cursor-pointer"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </>

                )}
            </div>
        </div>
    )
};

export default AthleteCard;