export interface HttpRequestConfig {
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean | undefined>;
    signal?: AbortSignal;
}

export interface IHttpClient {
    get<T>(url: string, config?: HttpRequestConfig): Promise<T>;
    post<T, B = unknown>(url: string, body?: B, config?: HttpRequestConfig): Promise<T>;
    put<T, B = unknown>(url: string, body?: B, config?: HttpRequestConfig): Promise<T>;
    delete<T>(url: string, config?: HttpRequestConfig): Promise<T>;
}