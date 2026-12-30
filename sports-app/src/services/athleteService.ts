import { type IAthlete } from '../interfaces/IAthlete';
import axios, { type AxiosResponse } from "axios";
import { BASE_URL } from '../global'

const athleteService = {

  /* 
    Service for handling CRUD operations for "Athlete".
    Uses Axios to fetch, create, update, and delete athletes from the API.
  */

  async getAll(): Promise<IAthlete[]> {
    const response: AxiosResponse<IAthlete[]> = await axios.get(`${BASE_URL}/athlete`)
    return response.data;
  },

  async getById(id: number): Promise<IAthlete> {
    const response: AxiosResponse<IAthlete> = await axios.get(`${BASE_URL}/athlete/${id}`);
    return response.data;
  },

  async addAthlete(athlete: Omit<IAthlete, "id">): Promise<IAthlete> {
    const response: AxiosResponse<IAthlete> = await axios.post(`${BASE_URL}/athlete`, athlete);
    return response.data;
  },

  async updateAthlete(id: number, updatedAthlete: Partial<IAthlete>): Promise<IAthlete> {
    const response: AxiosResponse<IAthlete> = await axios.put(`${BASE_URL}/athlete/${id}`, updatedAthlete);
    return response.data;
  },

  async deleteAthlete(id: number): Promise<void> { await axios.delete(`${BASE_URL}/athlete/${id}`); }

};

export default athleteService;