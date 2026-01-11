'use client';

import { useState, useEffect } from 'react';
import JobForm from '@/components/JobForm';
import JobDashboard from '@/components/JobDashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Dotix Job Scheduler
        </h1>
        <p className="text-gray-600 mb-8">
          Create, manage, and track background jobs
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <JobForm />
          </div>
          <div className="lg:col-span-2">
            <JobDashboard />
          </div>
        </div>
      </div>
    </main>
  );
}
