import axios from 'axios';
import { Job } from '@prisma/client';

const WEBHOOK_URL = process.env.WEBHOOK_URL || 'https://webhook.site/your-unique-id';

export const triggerWebhook = async (job: Job, completedAt: Date) => {
  try {
    // Parse JSON payload if it's stored as string (SQLite)
    const parsedPayload = typeof job.payload === 'string' 
      ? JSON.parse(job.payload) 
      : job.payload;

    const payload = {
      jobId: job.id,
      taskName: job.taskName,
      priority: job.priority,
      payload: parsedPayload,
      completedAt: completedAt.toISOString(),
    };

    console.log(`[Webhook] Triggering webhook for job ${job.id}...`);
    console.log(`[Webhook] URL: ${WEBHOOK_URL}`);
    console.log(`[Webhook] Payload:`, JSON.stringify(payload, null, 2));

    const response = await axios.post(WEBHOOK_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000, // 10 second timeout
    });

    console.log(`[Webhook] Success for job ${job.id}:`, {
      status: response.status,
      statusText: response.statusText,
    });

    return { success: true, response: response.data };
  } catch (error: any) {
    console.error(`[Webhook] Error for job ${job.id}:`, {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });

    // Don't throw - webhook failures shouldn't break the job completion
    return { success: false, error: error.message };
  }
};

