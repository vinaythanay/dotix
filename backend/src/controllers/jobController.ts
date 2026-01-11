import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { triggerWebhook } from '../services/webhookService';

const prisma = new PrismaClient();

export const createJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { taskName, payload, priority } = req.body;

    // Validation
    if (!taskName || !payload || !priority) {
      return res.status(400).json({ 
        message: 'Missing required fields: taskName, payload, priority' 
      });
    }

    if (!['Low', 'Medium', 'High'].includes(priority)) {
      return res.status(400).json({ 
        message: 'Priority must be Low, Medium, or High' 
      });
    }

    // Validate JSON payload
    let parsedPayload;
    try {
      parsedPayload = typeof payload === 'string' ? JSON.parse(payload) : payload;
    } catch (error) {
      return res.status(400).json({ 
        message: 'Invalid JSON payload' 
      });
    }

    const job = await prisma.job.create({
      data: {
        taskName,
        payload: JSON.stringify(parsedPayload), // SQLite stores JSON as string
        priority,
        status: 'pending',
      },
    });

    // Parse payload for response
    const jobResponse = {
      ...job,
      payload: parsedPayload,
    };

    res.status(201).json(jobResponse);
  } catch (error: any) {
    next(error);
  }
};

export const getJobs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, priority } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;

    const jobs = await prisma.job.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Parse JSON payloads for response
    const jobsResponse = jobs.map(job => ({
      ...job,
      payload: typeof job.payload === 'string' ? JSON.parse(job.payload) : job.payload,
    }));

    res.json(jobsResponse);
  } catch (error: any) {
    next(error);
  }
};

export const getJobById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({
      where: { id: parseInt(id) },
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Parse JSON payload for response
    const jobResponse = {
      ...job,
      payload: typeof job.payload === 'string' ? JSON.parse(job.payload) : job.payload,
    };

    res.json(jobResponse);
  } catch (error: any) {
    next(error);
  }
};

export const runJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({
      where: { id: parseInt(id) },
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.status !== 'pending') {
      return res.status(400).json({ 
        message: `Job is already ${job.status}. Only pending jobs can be run.` 
      });
    }

    // Update status to running
    await prisma.job.update({
      where: { id: parseInt(id) },
      data: { status: 'running' },
    });

    // Simulate processing (3 seconds)
    setTimeout(async () => {
      try {
        const completedAt = new Date();
        
        // Update status to completed
        const updatedJob = await prisma.job.update({
          where: { id: parseInt(id) },
          data: { 
            status: 'completed',
            updatedAt: completedAt,
          },
        });

        // Trigger webhook
        await triggerWebhook(updatedJob, completedAt);
      } catch (error) {
        console.error('Error completing job:', error);
      }
    }, 3000);

    // Return immediately with running status
    const runningJob = await prisma.job.findUnique({
      where: { id: parseInt(id) },
    });

    // Parse JSON payload for response
    const jobResponse = {
      ...runningJob,
      payload: typeof runningJob?.payload === 'string' ? JSON.parse(runningJob.payload) : runningJob?.payload,
    };

    res.json(jobResponse);
  } catch (error: any) {
    next(error);
  }
};

