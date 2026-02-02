import { Workflow } from './types';

const API_BASE = '/api/workflows';

export interface WorkflowListItem {
  name: string;
  fileName: string;
}

export async function fetchWorkflows(): Promise<WorkflowListItem[]> {
  const response = await fetch(API_BASE);
  if (!response.ok) {
    throw new Error('Failed to fetch workflows');
  }
  return response.json();
}

export async function fetchWorkflow(name: string): Promise<Workflow> {
  const response = await fetch(`${API_BASE}/${encodeURIComponent(name)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch workflow');
  }
  return response.json();
}

export async function createWorkflow(workflow: Workflow): Promise<void> {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(workflow),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create workflow');
  }
}

export async function updateWorkflow(oldName: string, workflow: Workflow): Promise<void> {
  const response = await fetch(`${API_BASE}/${encodeURIComponent(oldName)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(workflow),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update workflow');
  }
}

export async function deleteWorkflow(name: string): Promise<void> {
  const response = await fetch(`${API_BASE}/${encodeURIComponent(name)}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to delete workflow');
  }
}
