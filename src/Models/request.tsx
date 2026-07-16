import axios, { AxiosInstance } from 'axios';
import {Image} from './Image';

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

    getRequest(url: string) {
        return this.apiClient.get(url);
    }

    getToday() {
        return this.apiClient.get<Image>("/today");
    }

    getDate(date: string) {
        return this.apiClient.get<Image>("/photos?date=" + date);
    }

    getInterval(startDate: string, endDate: string, page: number) {
        return this.apiClient.get<Image[]>("/photos/interval?start_date=" + startDate + "&end_date=" + endDate + "&page=" + String(page));
    }

    getRandom(count: number) {
        return this.apiClient.get<Image>("photos/random?count=" + String(count));
    }
}