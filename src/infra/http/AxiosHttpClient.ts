import axios, { type AxiosInstance } from 'axios';
import type { HttpRequestConfig, IHttpClient } from '@/core/ports/IHttpClient';
import { AppError } from '@/core/errors/AppError';
import { NetworkError, ValidationError } from '@/core/errors/HttpError';

export class AxiosHttpClient implements IHttpClient {
    private readonly instance: AxiosInstance;

    constructor(baseURL: string) {
        this.instance = axios.create({
            baseURL,
            timeout: 15000,
            headers: { 'Content-Type': 'application/json' },
        });

        this.instance.interceptors.response.use(
            (response) => response,
            (error: unknown) => {
                if (!axios.isAxiosError(error)) {
                    return Promise.reject(new AppError('Erro inesperado na requisição.'));
                }

                if (!error.response) {
                    return Promise.reject(new NetworkError());
                }

                const { status, data } = error.response;
                const message = data?.error?.message ?? data?.message ?? 'Erro na comunicação com a API.';

                if (status === 422 || status === 400) {
                    return Promise.reject(new ValidationError(message, data?.error?.details));
                }

                return Promise.reject(new AppError(message, data?.error?.code ?? 'API_ERROR', status));
            },
        );
    }

    async get<T>(url: string, config?: HttpRequestConfig): Promise<T> {
        const res = await this.instance.get<T>(url, config);
        return res.data;
    }

    async post<T, B = unknown>(url: string, body?: B, config?: HttpRequestConfig): Promise<T> {
        const res = await this.instance.post<T>(url, body, config);
        return res.data;
    }

    async put<T, B = unknown>(url: string, body?: B, config?: HttpRequestConfig): Promise<T> {
        const res = await this.instance.put<T>(url, body, config);
        return res.data;
    }

    async delete<T>(url: string, config?: HttpRequestConfig): Promise<T> {
        const res = await this.instance.delete<T>(url, config);
        return res.data;
    }
}