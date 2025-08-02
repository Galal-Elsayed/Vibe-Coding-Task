export interface WebsiteSection {
  title: string;
  content: string;
}

export interface WebsiteIdea {
  id: string;
  prompt: string;
  sections: WebsiteSection[];
  createdAt: string;
}

export interface ApiResponse {
  success: boolean;
  data?: WebsiteIdea;
  error?: string;
}

export interface FormData {
  prompt: string;
} 