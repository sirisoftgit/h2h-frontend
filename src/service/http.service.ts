import { getAuthToken } from '../auth/authcontext';

const BASE_URL = process.env.REACT_APP_BE_LINK || "";

function isHeadersObject(obj: any): obj is Headers {
    return obj instanceof Headers;
}

function headersToObject(headers: Headers): Record<string, string> {
    const headersObject: Record<string, string> = {};
    headers.forEach((value, key) => {
        headersObject[key] = value;
    });
    return headersObject;
}

export async function httpService<T = unknown>(
    endpoint: string,
    options: RequestInit | undefined
): Promise<T> {
    const token = getAuthToken();

    let headers: Record<string, string> = {
        "Content-Type": "application/json",
    };

    if (options?.headers) {
        if (isHeadersObject(options.headers)) {
            headers = { ...headers, ...headersToObject(options.headers) };
        }
        else if (typeof options.headers === 'object' && !Array.isArray(options.headers)) {
            headers = { ...headers, ...options.headers };
        } else {
            throw new Error("Invalid headers format.");
        }
    }

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const config: RequestInit = {
        ...options,
        headers,
    };

    try {
        console.log(config)
        const response = await fetch(`${BASE_URL}${endpoint}`, config);

        if (response.ok) {
            const contentType = response.headers.get("content-type");
            if (contentType && contentType.includes("application/json")) {
                return (await response.json()) as T;
            }
        }
        else {
            throw response;
        }
        return (await response.text()) as unknown as T;
    } catch (error) {
        console.error("API Fetch Error:", error);
        throw error;
    }
}

export const api = {
    get: <T>(url: string, options?: RequestInit) => httpService<T>(url, options),
    post: <T>(url: string, body?: any, options?: RequestInit) =>
        httpService<T>(url, {
            method: "POST",
            body: JSON.stringify(body),
            ...options,
        }),
    put: <T>(url: string, body?: any, options?: RequestInit) =>
        httpService<T>(url, {
            method: "PUT",
            body: JSON.stringify(body),
            ...options,
        }),
    delete: <T>(url: string, options?: RequestInit) =>
        httpService<T>(url, { method: "DELETE", ...options }),
    patch: <T>(url: string, body?: any, options?: RequestInit) =>
        httpService<T>(url, {
            method: "PATCH",
            body: JSON.stringify(body),
            ...options,
        }),
};
