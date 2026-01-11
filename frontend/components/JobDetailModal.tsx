'use client';

import { Job } from '@/lib/api';

interface JobDetailModalProps {
  job: Job;
  onClose: () => void;
}

export default function JobDetailModal({ job, onClose }: JobDetailModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'running':
        return 'bg-cyan-100 text-cyan-800 border border-cyan-200';
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border border-slate-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-100 text-rose-800 border border-rose-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'Low':
        return 'bg-slate-100 text-slate-800 border border-slate-200';
      default:
        return 'bg-slate-100 text-slate-800 border border-slate-200';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 mb-1">
                Job Details
              </h2>
              <p className="text-sm text-slate-500">View complete job information</p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 text-2xl font-light w-8 h-8 flex items-center justify-center rounded hover:bg-slate-100 transition-colors"
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-1">Job ID</label>
              <p className="text-lg font-semibold text-slate-900">#{job.id}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-1">Task Name</label>
              <p className="text-base font-medium text-slate-900">{job.taskName}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
                <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${getPriorityColor(job.priority)}`}>
                  {job.priority}
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">Payload</label>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded border border-slate-700 overflow-x-auto text-sm font-mono">
                {JSON.stringify(job.payload, null, 2)}
              </pre>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-1">Created At</label>
                <p className="text-sm text-slate-700">{new Date(job.createdAt).toLocaleString()}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-1">Updated At</label>
                <p className="text-sm text-slate-700">{new Date(job.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={onClose}
              className="w-full bg-indigo-600 text-white font-medium py-2.5 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

