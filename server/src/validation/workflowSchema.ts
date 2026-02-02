import { z } from 'zod';

// Local parameter schema
export const LocalParamSchema = z.object({
  Name: z.string().min(1, 'Name is required'),
  Expression: z.string().min(1, 'Expression is required'),
});

// OnSuccess action schema
export const OnSuccessActionSchema = z.object({
  Name: z.string().min(1, 'Name is required').default('OutputExpression'),
  Context: z.object({
    Expression: z.string().min(1, 'Expression is required'),
  }),
});

// OnFailure action schema (optional)
export const OnFailureActionSchema = z.object({
  Name: z.string().optional(),
  Context: z.object({
    Expression: z.string().optional(),
    Message: z.string().optional(),
  }).optional(),
}).optional();

// Actions schema
export const ActionsSchema = z.object({
  OnSuccess: OnSuccessActionSchema,
  OnFailure: OnFailureActionSchema,
});

// Rule schema
export const RuleSchema = z.object({
  RuleName: z.string().min(1, 'RuleName is required'),
  Expression: z.string().min(1, 'Expression is required'),
  RuleExpressionType: z.string().default('LambdaExpression'),
  Active: z.boolean().default(true),
  ErrorMessage: z.string().optional(),
  Operator: z.enum(['And', 'Or', 'None']).default('None'),
  LocalParams: z.array(LocalParamSchema).optional().default([]),
  Actions: ActionsSchema,
});

// Workflow schema
export const WorkflowSchema = z.object({
  WorkflowName: z.string().min(1, 'WorkflowName is required'),
  Rules: z.array(RuleSchema).min(1, 'At least one rule is required'),
});

// Array wrapper schema (file format)
export const WorkflowFileSchema = z.array(WorkflowSchema);

// TypeScript types
export type LocalParam = z.infer<typeof LocalParamSchema>;
export type OnSuccessAction = z.infer<typeof OnSuccessActionSchema>;
export type OnFailureAction = z.infer<typeof OnFailureActionSchema>;
export type Actions = z.infer<typeof ActionsSchema>;
export type Rule = z.infer<typeof RuleSchema>;
export type Workflow = z.infer<typeof WorkflowSchema>;
export type WorkflowFile = z.infer<typeof WorkflowFileSchema>;
