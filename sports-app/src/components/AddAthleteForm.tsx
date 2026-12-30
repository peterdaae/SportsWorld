import { useContext, useState } from "react"
import { AthleteContext } from "../contexts/AthleteContext"
import type { IAthleteContext } from "../interfaces/IAthleteContext"
import type { IAthlete } from "../interfaces/IAthlete"

const AddAthleteForm = () => {

    /* Variables */
    const { athletes, addAthlete } = useContext(AthleteContext) as IAthleteContext
    const [id, setId] = useState<string>("")
    const [name, setName] = useState<string>("")
    const [gender, setGender] = useState<string>("Male");
    const [price, setPrice] = useState<string>("");
    const [imageUrl, setImageUrl] = useState<string>("");
    const [imageFile, setImageFile] = useState<File | undefined>(undefined);
    const [purchaseStatus, setPurchaseStatus] = useState<boolean>(false);

    /* Variables for user feedback */
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [feedbackMessage, setFeedbackMessage] = useState<String>("");

    /* Functions */
    //This functiton handles file selection and store both file name and data
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {

            setImageUrl(file.name);
            setImageFile(file);
        }
    };

    //Handles new athlete information on click, with feedback on errors/success to user.
    const handleAdd = (): void => {
        const existingAthlete = athletes?.find(a => a.id === Number(id));

        if (!id || !name || !price) {
            setErrorMessage("Please input all fields.");
            return;
        }

        if (parseInt(price) < 0) {
            setErrorMessage("Please input a price over 0.")
        }

        if (existingAthlete) {
            setErrorMessage("This id is already existing try another one!");
            return;
        }

        setErrorMessage("");
        setFeedbackMessage("Athlete registered correctly!")

        const newAthlete: IAthlete = {
            id: parseInt(id, 10),
            name,
            gender,
            price: parseInt(price, 10),
            imageUrl: imageUrl ? `/${imageUrl}` : "defaultFootBall.jpeg",
            purchaseStatus
        };

        addAthlete(newAthlete, imageFile!);

        //Resets all inputs at the end on add
        setId("");
        setName("");
        setGender("");
        setPrice("");
        setPurchaseStatus(false);
        setImageUrl("");
    };

    //Ui for the form
    return (
        <section className="flex flex-col justify-center w-3/5 h-120 p-4 bg-slate-700 text-amber-50 rounded-md bprder border-slate-600 shadow-lg">
            <h3 className="text-center text-xl font-bold mb-2">Register an athlete</h3>

            <div className="space-y-5">
                <input
                    type="number"
                    placeholder="Athlete Id"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                />

                <input
                    type="text"
                    placeholder="Athlete name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                />

                {/* Category */}
                <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>

                </select>

                <input
                    type="number"
                    min="0"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="border border-gray-300 rounded-md p-2 w-full"
                />

                {imageUrl && (
                    <p className="text-sm text-gray-600">Chosen file: {imageUrl}</p>
                )}

                {/* Feedback messages to user */}
                {errorMessage && (
                    <p className="text-red-500 font-semibold">{errorMessage}</p>
                )}

                {feedbackMessage && (
                    <p className="text-emerald-500 font-semibold">{feedbackMessage}</p>
                )}

                <button
                    onClick={handleAdd}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-amber-50 px-4 py-2 font-semibold rounded-md"
                >
                    Register
                </button>
            </div>
        </section>
    );
};

export default AddAthleteForm;