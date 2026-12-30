import { createContext, type ReactNode, useState, useEffect } from 'react';
import { type IAthleteContext } from '../interfaces/IAthleteContext';
import { type IAthlete } from '../interfaces/IAthlete';
import athleteService from '../services/athleteService';
import ImageUploadService from '../services/imageUploadService';
export const AthleteContext = createContext<IAthleteContext | null>(null);

interface AthleteProviderProps {
    children: ReactNode;
}

export const AthleteProvider = ({ children }: AthleteProviderProps) => {
    const [athletes, setAthletes] = useState<IAthlete[]>([]);

    //Fetches all the available athletes from the API
    const fetchAthletes = async () => {
        try {
            const data = await athleteService.getAll();
            setAthletes(data);
        } catch (error) {
            console.error("Failed to fetch athletes:", error);
        } 
    };

    //Runs once to show available athletes, errors are handled in specific components
    useEffect(() => {
        fetchAthletes();
    }, []);

    //Uses 2 different services for api calls. 1 to upload images and 1 to add an athlete 
    const addAthlete = async (athlete: IAthlete, imageFile: File) => {
        let uploadedImageUrl = athlete.imageUrl;
        if (imageFile) {
            const response = await ImageUploadService.uploadImage(imageFile);
            const fileName = response.data.fileName;
            uploadedImageUrl = `/${fileName}`;
        }

        const athleteAdd = {
            ...athlete,
            imageUrl: uploadedImageUrl || "default.png",
        };
        try {
            const newAthlete = await athleteService.addAthlete(athleteAdd);
            setAthletes((prev) => [...prev, newAthlete]);
        } catch (error) {
            console.error("Failed to add athlete:", error);
        }
    };

    //Also uses to services for API calls, but instead of adding it updates existing athletes
    const updateAthlete = async (athleteId: number, updatedAthlete: Partial<IAthlete>, imageFile?: File) => {
        try {
            let finalImageUrl = updatedAthlete.imageUrl;

            if (imageFile) {
                const response = await ImageUploadService.uploadImage(imageFile);
                const fileName = response.data.fileName;
                finalImageUrl = fileName ? `/${fileName}` : finalImageUrl;
            }

            if (finalImageUrl) {
                updatedAthlete.imageUrl = finalImageUrl;
            }

            const updated = await athleteService.updateAthlete(athleteId, updatedAthlete);
            setAthletes((prev) =>
                prev.map((athlete) => athlete.id === athleteId ? { ...athlete, ...updated } : athlete)
            );
        } catch (error) {
            console.error("Failed to update Athlete:", error)
        };
    };

    const deleteAthlete = async (athleteId: number) => {
        try {
            await athleteService.deleteAthlete(athleteId)
            setAthletes((prev) => prev.filter((athlete) => athlete.id !== athleteId));
        } catch (error) {
            console.error("Failed to delete Athlete:", error)
        };
    };

    const getAthleteById = async (athleteId: number): Promise<IAthlete | undefined> => {
        try {
            const localAthlete = athletes.find((athlete) => athlete.id === athleteId);
            if (localAthlete) return localAthlete;

            const data = athleteService.getById(athleteId);
            return data;
        } catch (error) {
            console.error("Failed to fetch athlete by id:", error);
            return undefined;
        };
    };

    //Returns all functions + the athlete list to be used by other components. 
    return (
        <AthleteContext.Provider value={{ athletes, addAthlete, updateAthlete, deleteAthlete, getAthleteById }}>
            {children}
        </AthleteContext.Provider>
    );
};

