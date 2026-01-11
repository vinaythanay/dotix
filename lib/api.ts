import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export interface Job {
  id: number;
  taskName: string;
  payload: any;
  priority: 'Low' | 'Medium' | 'High';
  status: 'pending' | 'running' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface CreateJobData {
  taskName: string;
  payload: string; // JSON string
  priority: 'Low' | 'Medium' | 'High';
}

export const api = {
  // Create a new job
  createJob: async (data: CreateJobData): Promise<Job> => {
    const response = await axios.post(`${API_BASE_URL}/jobs`, data);
    return response.data;
  },

  // Get all jobs
  getJobs: async (filters?: { status?: string; priority?: string }): Promise<Job[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.priority) params.append('priority', filters.priority);
    
    const response = await axios.get(`${API_BASE_URL}/jobs?${params.toString()}`);
    return response.data;
  },

  // Get a single job by ID
  getJob: async (id: number): Promise<Job> => {
    const response = await axios.get(`${API_BASE_URL}/jobs/${id}`);
    return response.data;
  },

  // Run a job
  runJob: async (id: number): Promise<Job> => {
    const response = await axios.post(`${API_BASE_URL}/run-job/${id}`);
    return response.data;
  },
};

