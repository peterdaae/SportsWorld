import type { AxiosResponse } from "axios";
import type { IFinance } from "../interfaces/IFinance";
import axios from "axios";
import { BASE_URL } from "../global";



const financeService = {

    /* 
        Service for handling CRUD operations for "Finance".
        Uses Axios to fetch and update finance from the API.
    */

    async getAll(): Promise<IFinance[]> {
        const response: AxiosResponse<IFinance[]> = await axios.get(`${BASE_URL}/finance`)
        return response.data
    },

    async updateFinanceApi(id: number, updateFinance: Partial<IFinance>): Promise<IFinance> {
        const response: AxiosResponse<IFinance> = await axios.put(`${BASE_URL}/finance/${id}`, updateFinance);
        return response.data;
    },
};

export default financeService;