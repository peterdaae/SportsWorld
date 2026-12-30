import type { IAthlete } from "./IAthlete";

//This functions must be implemented in the corresponding context.
export interface IAthleteContext {
    athletes: IAthlete[] | null;
    addAthlete: (athlete: IAthlete, imageFile: File) => Promise<void>
    updateAthlete: (athleteId: number, updateAthlete: Partial<IAthlete>, imageFile?: File) => Promise<void>
    deleteAthlete: (athleteId: number) => Promise<void>
    getAthleteById: (athleteId: number) => Promise<IAthlete | undefined>
}