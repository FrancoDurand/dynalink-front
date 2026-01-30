// API Configuration and service implementation
import axios from 'axios';

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:3000';
export const APP_HOST = import.meta.env.VITE_APP_HOST || 'http://localhost:3000';

const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('dynalink_token');
    if (token && config.headers) {
      (config.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default http;


// Types
export interface AuthResponse {
  token: string;
}

export interface HistoryEntry {
  to: string;
  createdAt: string;
}

export interface ShortLink {
  id: number;
  shortUrl: string;
  history: HistoryEntry[];
}

export interface CreateLinkRequest {
  to: string;
  shortUrl?: string;
}

export interface UpdateLinkRequest {
  shortLinkId: number;
  to: string;
}

export interface UpdateShortUrlRequest {
  shortLinkId: number;
  shortUrl: string;
}

// Storage
export const storage = {
  getToken: (): string | null => {
    return localStorage.getItem('dynalink_token');
  },
  setToken: (token: string) => {
    localStorage.setItem('dynalink_token', token);
  },
  removeToken: () => {
    localStorage.removeItem('dynalink_token');
  }
};

// API Service using Axios instance
function handleAxiosError(error: any): never {
  if (error.response && error.response.data) {
    const msg = error.response.data.message || JSON.stringify(error.response.data);
    throw new Error(msg);
  }
  throw error;
}

export const api = {
  async signUp(email: string, password: string): Promise<AuthResponse> {
    try {
      const res = await http.post<AuthResponse>('/auth/sign-up', { email, password });
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const res = await http.post<AuthResponse>('/auth/sign-in', { email, password });
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async getLinks(): Promise<ShortLink[]> {
    try {
      const res = await http.get<ShortLink[]>('/links');
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async createLink(data: CreateLinkRequest): Promise<ShortLink> {
    try {
      const res = await http.post<ShortLink>('/links', data);
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async updateLink(data: UpdateLinkRequest): Promise<ShortLink> {
    try {
      const res = await http.put<ShortLink>('/links', data);
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async updateShortUrl(data: UpdateShortUrlRequest): Promise<ShortLink> {
    try {
      const res = await http.put<ShortLink>('/links/short-url', data);
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async getLinkByShortUrl(shortUrl: string): Promise<{ redirectUrl: string }> {
    try {
      const encoded = encodeURIComponent(shortUrl);
      const res = await http.get<{ redirectUrl: string }>(`/links/${encoded}`);
      return res.data;
    } catch (err) {
      handleAxiosError(err);
    }
  },

  async deleteLink(id: number): Promise<void> {
    try {
      await http.delete(`/links/${id}`);
    } catch (err) {
      handleAxiosError(err);
    }
  }
};

