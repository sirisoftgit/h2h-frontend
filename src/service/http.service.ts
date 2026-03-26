import { error } from "console";
import { getAuthToken, useAuth, forceLogout } from "../auth/authcontext";

export const BASE_URL = import.meta.env.VITE_BE_LINK || "";

function headersToObject(headers: Headers): Record<string, string> {
  const obj: Record<string, string> = {};
  headers.forEach((value, key) => (obj[key] = value));
  return obj;
}

export async function HttpService<T = unknown>(
  endpoint: string,
  options: RequestInit | undefined
): Promise<T> {
  const token = getAuthToken();
  const actionForceLogout = forceLogout

  const isFormData = options?.body instanceof FormData;

  // const { success, error } = useToast();

  let headers: Record<string, string> = {};

  // ตั้ง Content-Type เฉพาะ JSON เท่านั้น
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }
  else {

  }

  if (options?.headers) {
    if (options.headers instanceof Headers) {
      headers = { ...headers, ...headersToObject(options.headers) };
    } else if (
      typeof options.headers === "object" &&
      !Array.isArray(options.headers)
    ) {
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
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (response.ok) {
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return (await response.json()) as T;
      }
    } else {
      if (response.status === 401) {
        actionForceLogout()
        throw { error: "Session หมดอายุ" };
      }

      if (response.status === 502) {
        throw { error: "เกิดข้อผิดพลาด กรุณาติดต่อผู้ดูแลระบบ" };
      }

      if (response.status === 409) {
        throw { ...(await response.json()), status: response.status };
      }

      throw await response.json();
    }
    return (await response.text()) as unknown as T;
  } catch (error) {
    console.error("API Fetch Error:", error);
    throw error;
  }
}

export async function HttpServiceDownload(
  fileName: string,
  endpoint: string,
  options: RequestInit | undefined,
  type: "pdf" | "excel"
): Promise<string> {
  const token = getAuthToken();
  const actionForceLogout = forceLogout;

  let headers: Record<string, string> = {};

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      if (response.status === 401) {
        actionForceLogout();
        throw { error: "Session หมดอายุ" };
      }
      throw await response.json();
    }

    const contentType =
      response.headers.get("content-type") === "application/octet-stream"
        ? (type === "excel" ? "application/vnd.ms-excel" : "application/pdf")
        : response.headers.get("content-type")!;

    const buffer = await response.arrayBuffer();

    const blob = new Blob([buffer], { type: contentType });

    return (`${URL.createObjectURL(blob)}#${encodeURIComponent(fileName)}`);
  } catch (error) {
    console.error("API Download Error:", error);
    throw error;
  }
}

export const api = {
  get: <T>(url: string, options?: RequestInit) => HttpService<T>(url, options),
  post: <T>(url: string, body?: any, options?: RequestInit) =>
    HttpService<T>(url, {
      method: "POST",
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...options,
    }),
  put: <T>(url: string, body?: any, options?: RequestInit) =>
    HttpService<T>(url, {
      method: "PUT",
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...options,
    }),
  delete: <T>(url: string, options?: RequestInit) =>
    HttpService<T>(url, { method: "DELETE", ...options }),
  patch: <T>(url: string, body?: any, options?: RequestInit) =>
    HttpService<T>(url, {
      method: "PATCH",
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...options,
    }),
  uploadFiles: <T>(url: string, formData: FormData, options?: RequestInit) =>
    HttpService<T>(url, {
      method: "POST",
      body: formData,
      ...options,
    }),
  downloadFile: (url: string, fileName: string) =>
    HttpServiceDownload(fileName, url, {
      method: "GET",
    }, "pdf"),
  downloadFileExcelPost: (url: string, fileName: string, body?: any) =>
    HttpServiceDownload(fileName, url, {
      method: "Post",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }, "excel"),
};
