import fs from 'fs/promises';
import path from 'path';
import { Workflow, WorkflowFile, WorkflowFileSchema } from '../validation/workflowSchema';

const WORKFLOWS_DIR = path.join(process.cwd(), '..', 'workflows');

// Ensure workflows directory exists
export async function ensureWorkflowsDir() {
  try {
    await fs.access(WORKFLOWS_DIR);
  } catch {
    await fs.mkdir(WORKFLOWS_DIR, { recursive: true });
  }
}

// Sanitize workflow name for filesystem
function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9_-]/g, '_');
}

// Get file path for a workflow
function getFilePath(workflowName: string): string {
  const sanitized = sanitizeFilename(workflowName);
  return path.join(WORKFLOWS_DIR, `${sanitized}.json`);
}

// List all workflow files
export async function listWorkflows(): Promise<{ name: string; fileName: string }[]> {
  await ensureWorkflowsDir();
  
  const files = await fs.readdir(WORKFLOWS_DIR);
  const jsonFiles = files.filter(f => f.endsWith('.json'));
  
  const workflows = await Promise.all(
    jsonFiles.map(async (fileName) => {
      try {
        const content = await fs.readFile(path.join(WORKFLOWS_DIR, fileName), 'utf-8');
        const parsed = JSON.parse(content);
        const validated = WorkflowFileSchema.parse(parsed);
        return {
          name: validated[0]?.WorkflowName || fileName.replace('.json', ''),
          fileName: fileName.replace('.json', ''),
        };
      } catch {
        return {
          name: fileName.replace('.json', ''),
          fileName: fileName.replace('.json', ''),
        };
      }
    })
  );
  
  return workflows;
}

// Read a specific workflow
export async function readWorkflow(workflowName: string): Promise<Workflow> {
  const filePath = getFilePath(workflowName);
  
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(content);
    const validated = WorkflowFileSchema.parse(parsed);
    
    if (validated.length === 0) {
      throw new Error('Workflow file is empty');
    }
    
    return validated[0];
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      throw new Error('Workflow not found');
    }
    throw error;
  }
}

// Check if workflow exists
export async function workflowExists(workflowName: string): Promise<boolean> {
  const filePath = getFilePath(workflowName);
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

// Create a new workflow
export async function createWorkflow(workflow: Workflow): Promise<void> {
  await ensureWorkflowsDir();
  
  const exists = await workflowExists(workflow.WorkflowName);
  if (exists) {
    throw new Error('Workflow already exists');
  }
  
  const filePath = getFilePath(workflow.WorkflowName);
  const fileContent: WorkflowFile = [workflow];
  
  await fs.writeFile(filePath, JSON.stringify(fileContent, null, 2), 'utf-8');
}

// Update an existing workflow
export async function updateWorkflow(oldName: string, workflow: Workflow): Promise<void> {
  const oldFilePath = getFilePath(oldName);
  const newFilePath = getFilePath(workflow.WorkflowName);
  
  // Check if old workflow exists
  const exists = await workflowExists(oldName);
  if (!exists) {
    throw new Error('Workflow not found');
  }
  
  // If name changed, check new name doesn't conflict
  if (oldName !== workflow.WorkflowName) {
    const newExists = await workflowExists(workflow.WorkflowName);
    if (newExists) {
      throw new Error('Workflow with new name already exists');
    }
  }
  
  const fileContent: WorkflowFile = [workflow];
  
  // Write to new location
  await fs.writeFile(newFilePath, JSON.stringify(fileContent, null, 2), 'utf-8');
  
  // Delete old file if name changed
  if (oldName !== workflow.WorkflowName) {
    await fs.unlink(oldFilePath);
  }
}

// Delete a workflow
export async function deleteWorkflow(workflowName: string): Promise<void> {
  const filePath = getFilePath(workflowName);
  
  try {
    await fs.unlink(filePath);
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      throw new Error('Workflow not found');
    }
    throw error;
  }
}
