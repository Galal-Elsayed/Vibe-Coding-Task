import axios from 'axios';
import { WebsiteIdea, ApiResponse, FormData } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const websiteApi = {
  // Submit a website idea and get sections
  async submitIdea(data: FormData): Promise<WebsiteIdea> {
    const response = await api.post<ApiResponse>('/api/website-ideas', data);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to submit idea');
    }
    return response.data.data;
  },

  // Get all stored website ideas
  async getIdeas(): Promise<WebsiteIdea[]> {
    const response = await api.get<{ success: boolean; data: WebsiteIdea[] }>('/api/website-ideas');
    if (!response.data.success) {
      throw new Error('Failed to fetch ideas');
    }
    return response.data.data;
  },

  // Get a specific website idea by ID
  async getIdea(id: string): Promise<WebsiteIdea> {
    const response = await api.get<ApiResponse>(`/api/website-ideas/${id}`);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch idea');
    }
    return response.data.data;
  },
}; 