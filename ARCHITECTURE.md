# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser (localhost:3000)                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    React Frontend (Vite)                    │ │
│  │  ┌──────────────┬──────────────┬──────────────────────┐    │ │
│  │  │  ListPage    │  CreatePage  │      EditPage        │    │ │
│  │  │              │              │                       │    │ │
│  │  │  - Search    │  - Form      │   - Load workflow    │    │ │
│  │  │  - Filter    │  - Validate  │   - Update form      │    │ │
│  │  │  - Actions   │  - Submit    │   - Submit changes   │    │ │
│  │  └──────┬───────┴──────┬───────┴──────────┬───────────┘    │ │
│  │         │              │                   │                │ │
│  │         └──────────────┼───────────────────┘                │ │
│  │                        │                                    │ │
│  │         ┌──────────────▼───────────────────────┐           │ │
│  │         │   Components (Reusable)              │           │ │
│  │         │   - RuleEditor                       │           │ │
│  │         │   - LocalParamsEditor                │           │ │
│  │         │   - ActionsEditor                    │           │ │
│  │         └──────────────┬───────────────────────┘           │ │
│  │                        │                                    │ │
│  │         ┌──────────────▼───────────────────────┐           │ │
│  │         │   API Client (api.ts)                │           │ │
│  │         │   - fetchWorkflows()                 │           │ │
│  │         │   - createWorkflow()                 │           │ │
│  │         │   - updateWorkflow()                 │           │ │
│  │         │   - deleteWorkflow()                 │           │ │
│  │         └──────────────┬───────────────────────┘           │ │
│  │                        │                                    │ │
│  └────────────────────────┼────────────────────────────────────┘ │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                            │ HTTP/REST (JSON)
                            │
┌───────────────────────────▼──────────────────────────────────────┐
│                   Express Server (localhost:3001)                 │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    API Routes                               │  │
│  │  GET    /api/workflows          → List all workflows       │  │
│  │  GET    /api/workflows/:name    → Get specific workflow    │  │
│  │  POST   /api/workflows          → Create new workflow      │  │
│  │  PUT    /api/workflows/:name    → Update workflow          │  │
│  │  DELETE /api/workflows/:name    → Delete workflow          │  │
│  └────────────────────┬───────────────────────────────────────┘  │
│                       │                                           │
│  ┌────────────────────▼───────────────────────────────────────┐  │
│  │              Validation Layer (Zod)                         │  │
│  │  - WorkflowSchema                                           │  │
│  │  - RuleSchema                                               │  │
│  │  - Field-level validation                                   │  │
│  │  - Error formatting                                         │  │
│  └────────────────────┬───────────────────────────────────────┘  │
│                       │                                           │
│  ┌────────────────────▼───────────────────────────────────────┐  │
│  │           Service Layer (workflowStore.ts)                  │  │
│  │  - listWorkflows()                                          │  │
│  │  - readWorkflow()                                           │  │
│  │  - createWorkflow()                                         │  │
│  │  - updateWorkflow()                                         │  │
│  │  - deleteWorkflow()                                         │  │
│  │  - sanitizeFilename()                                       │  │
│  └────────────────────┬───────────────────────────────────────┘  │
│                       │                                           │
└───────────────────────┼───────────────────────────────────────────┘
                        │
                        │ File I/O (async)
                        │
┌───────────────────────▼──────────────────────────────────────────┐
│                    File System Storage                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                  ./workflows/                               │  │
│  │                                                             │  │
│  │  ├── impliedLossCost.json                                  │  │
│  │  ├── testWorkflow.json                                     │  │
│  │  ├── anotherWorkflow.json                                  │  │
│  │  └── ...                                                    │  │
│  │                                                             │  │
│  │  Each file: [{ WorkflowName, Rules }]                      │  │
│  └────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Create Workflow Flow
```
User fills form
    ↓
React Hook Form validates (Zod)
    ↓
POST /api/workflows
    ↓
Server validates request (Zod)
    ↓
Check for duplicates
    ↓
Sanitize filename
    ↓
Write JSON file to disk
    ↓
Return 201 Created
    ↓
Navigate to list page
    ↓
Show success toast
```

### Edit Workflow Flow
```
User clicks Edit
    ↓
GET /api/workflows/:name
    ↓
Server reads JSON file
    ↓
Parse and validate
    ↓
Return workflow data
    ↓
Populate form with data
    ↓
User modifies fields
    ↓
PUT /api/workflows/:name
    ↓
Server validates changes
    ↓
Write updated JSON file
    ↓
If name changed, rename file
    ↓
Return 200 OK
    ↓
Navigate to list page
```

### Delete Workflow Flow
```
User clicks Delete
    ↓
Show confirmation modal
    ↓
User confirms
    ↓
DELETE /api/workflows/:name
    ↓
Server deletes file
    ↓
Return 200 OK
    ↓
Refresh list
    ↓
Show success toast
```

## Component Hierarchy

```
App (Router)
├── Header
│   └── Navigation
│       ├── Link: Workflows
│       └── Link: Create New
│
└── Routes
    ├── ListWorkflows
    │   ├── Search input
    │   ├── Create button
    │   ├── Table
    │   │   └── Row (for each workflow)
    │   │       ├── Edit button
    │   │       └── Delete button
    │   └── DeleteConfirmModal
    │
    ├── CreateWorkflow
    │   ├── FormProvider (React Hook Form)
    │   ├── Workflow name input
    │   ├── Rules section
    │   │   ├── RuleEditor (for each rule)
    │   │   │   ├── Rule fields
    │   │   │   ├── LocalParamsEditor
    │   │   │   │   └── Param rows (add/remove)
    │   │   │   └── ActionsEditor
    │   │   │       ├── OnSuccess section
    │   │   │       └── OnFailure section (optional)
    │   │   └── Add Rule button
    │   └── Submit buttons
    │
    └── EditWorkflow
        └── (same structure as CreateWorkflow)
```

## Technology Stack Details

### Frontend Stack
```
┌─────────────────────────────────────┐
│  React 18                            │  UI Library
│  └── TypeScript                      │  Type Safety
│      └── Vite                        │  Build Tool
│          └── React Router v6         │  Navigation
│              ├── React Hook Form     │  Form Management
│              │   └── Zod Resolver    │  Validation Integration
│              └── Zod                 │  Schema Validation
└─────────────────────────────────────┘
```

### Backend Stack
```
┌─────────────────────────────────────┐
│  Node.js                             │  Runtime
│  └── Express                         │  Web Framework
│      └── TypeScript                  │  Type Safety
│          ├── CORS                    │  Cross-Origin
│          ├── Zod                     │  Validation
│          └── fs/promises             │  File I/O
└─────────────────────────────────────┘
```

## Error Handling Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     Request Received                         │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
          ┌────────────────────────┐
          │  Zod Schema Validation │
          └────────┬────────────────┘
                   ↓
           ┌───────────────┐
           │ Valid?        │
           └───┬───────┬───┘
          Yes  │       │ No
               ↓       ↓
      ┌────────────┐  ┌─────────────────────────┐
      │  Continue  │  │  Return 400 Bad Request │
      │            │  │  with field errors      │
      └─────┬──────┘  └─────────────────────────┘
            ↓
   ┌────────────────┐
   │ Business Logic │
   │ (File ops)     │
   └────┬───────────┘
        ↓
   ┌─────────────────┐
   │  Success?       │
   └───┬─────────┬───┘
      Yes       No
       ↓         ↓
   ┌──────┐  ┌────────────────────────┐
   │ 200  │  │  404 Not Found         │
   │ 201  │  │  409 Conflict          │
   │      │  │  500 Internal Error    │
   └──────┘  └────────────────────────┘
```

## Security Considerations

```
┌─────────────────────────────────────────────────┐
│  Security Measures Implemented                   │
├─────────────────────────────────────────────────┤
│  ✅ Input Sanitization                          │
│     - Filename sanitization (no ../, ./, etc.)  │
│     - Special character replacement             │
│                                                  │
│  ✅ Validation                                  │
│     - Zod schema validation on all inputs       │
│     - Type checking with TypeScript             │
│                                                  │
│  ✅ Error Handling                              │
│     - No stack traces exposed to client         │
│     - Meaningful error messages                 │
│                                                  │
│  ✅ CORS Configuration                          │
│     - Configured for development                │
│     - Should be restricted in production        │
│                                                  │
│  ⚠️  Authentication/Authorization               │
│     - NOT implemented (add if needed)           │
│                                                  │
│  ⚠️  Rate Limiting                              │
│     - NOT implemented (add if needed)           │
└─────────────────────────────────────────────────┘
```

## File Structure Convention

```
Workflow File Format:
┌─────────────────────────────────────────┐
│ [                                        │  ← Array wrapper
│   {                                      │  ← Workflow object
│     "WorkflowName": "string",           │
│     "Rules": [                          │
│       {                                 │
│         "RuleName": "string",           │
│         "Expression": "string",         │
│         "RuleExpressionType": "string", │
│         "Enabled": boolean,             │
│         "ErrorMessage": "string?",      │
│         "Operator": "And|Or|None",      │
│         "LocalParams": [                │
│           {                             │
│             "Name": "string",           │
│             "Expression": "string"      │
│           }                             │
│         ],                              │
│         "Actions": {                    │
│           "OnSuccess": {                │
│             "Name": "string",           │
│             "Context": {                │
│               "Expression": "string"    │
│             }                           │
│           },                            │
│           "OnFailure": {                │  ← Optional
│             "Name": "string",           │
│             "Context": {                │
│               "Expression": "string?",  │
│               "Message": "string?"      │
│             }                           │
│           }                             │
│         }                               │
│       }                                 │
│     ]                                   │
│   }                                     │
│ ]                                       │
└─────────────────────────────────────────┘
```

## Development Workflow

```
1. Edit code
   ↓
2. TypeScript compiles (tsc)
   ↓
3. Vite hot-reloads (frontend)
   tsx watches (backend)
   ↓
4. Test in browser
   ↓
5. Repeat
```
