import axios, { AxiosInstance } from 'axios';
import {ImageType} from './image';

export class AxiosRequest {
    apiClient: AxiosInstance;

    constructor(request: string = "http://localhost:8000/apod") {
        this.apiClient = axios.create({
            baseURL: request,
            headers: {
                "Content-Type": "application/json",
            },
        });
    }

    async getToday(): Promise<ImageType> {
        const res = await this.apiClient.get<ImageType>("/today");
        return res.data
    }

    async getDate(date: string) {
        const res = await this.apiClient.get<ImageType>("/photos?date=" + date);
        return res.data
    }
    //
    async getRange(startDate: string, endDate: string, page: number = 1) {
        const res = await this.apiClient.get<ImageType[]>("/photos/interval?start_date=" + startDate + "&end_date=" + endDate + "&page=" + String(page));
        return res.data
    }
    //
    async getRandom(count: number) {
        const res = await this.apiClient.get<ImageType[]>("photos/random?count=" + String(count));
        return res.data
    }
}