import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { WorkflowSchema } from '../validation/workflowSchema';
import * as workflowStore from '../services/workflowStore';

const router = Router();

// List all workflows
router.get('/', async (req: Request, res: Response) => {
  try {
    const workflows = await workflowStore.listWorkflows();
    res.json(workflows);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to list workflows', details: error.message });
  }
});

// Get a specific workflow
router.get('/:name', async (req: Request, res: Response) => {
  try {
    const workflow = await workflowStore.readWorkflow(req.params.name);
    res.json(workflow);
  } catch (error: any) {
    if (error.message === 'Workflow not found') {
      res.status(404).json({ error: 'Workflow not found' });
    } else {
      res.status(500).json({ error: 'Failed to read workflow', details: error.message });
    }
  }
});

// Create a new workflow
router.post('/', async (req: Request, res: Response) => {
  try {
    // Validate request body
    const workflow = WorkflowSchema.parse(req.body);
    
    await workflowStore.createWorkflow(workflow);
    res.status(201).json({ message: 'Workflow created successfully', workflow });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ 
        error: 'Validation failed', 
        details: error.errors.map(e => ({
          path: e.path.join('.'),
          message: e.message,
        }))
      });
    } else if (error.message === 'Workflow already exists') {
      res.status(409).json({ error: 'Workflow already exists' });
    } else {
      res.status(500).json({ error: 'Failed to create workflow', details: error.message });
    }
  }
});

// Update an existing workflow
router.put('/:name', async (req: Request, res: Response) => {
  try {
    const oldName = req.params.name;
    
    // Validate request body
    const workflow = WorkflowSchema.parse(req.body);
    
    await workflowStore.updateWorkflow(oldName, workflow);
    res.json({ message: 'Workflow updated successfully', workflow });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ 
        error: 'Validation failed', 
        details: error.errors.map(e => ({
          path: e.path.join('.'),
          message: e.message,
        }))
      });
    } else if (error.message === 'Workflow not found') {
      res.status(404).json({ error: 'Workflow not found' });
    } else if (error.message === 'Workflow with new name already exists') {
      res.status(409).json({ error: 'Workflow with new name already exists' });
    } else {
      res.status(500).json({ error: 'Failed to update workflow', details: error.message });
    }
  }
});

// Delete a workflow
router.delete('/:name', async (req: Request, res: Response) => {
  try {
    await workflowStore.deleteWorkflow(req.params.name);
    res.json({ message: 'Workflow deleted successfully' });
  } catch (error: any) {
    if (error.message === 'Workflow not found') {
      res.status(404).json({ error: 'Workflow not found' });
    } else {
      res.status(500).json({ error: 'Failed to delete workflow', details: error.message });
    }
  }
});

export default router;
