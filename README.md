# Workflow Manager for Microsoft Rules Engine

A full-stack CRUD web application for managing workflow JSON files for [Microsoft Rules Engine](https://microsoft.github.io/RulesEngine/) on disk.

## About Microsoft Rules Engine

This application manages workflows for [Microsoft Rules Engine](https://microsoft.github.io/RulesEngine/) - a library/NuGet package for abstracting business logic/rules/policies out of a system. It provides a highly extensible and dynamic rule evaluation engine that supports loading rules from JSON, allowing you to modify business rules without code changes.

**Learn more:**
- 📖 Documentation: https://microsoft.github.io/RulesEngine/
- 💻 GitHub Repository: https://github.com/microsoft/RulesEngine
- 📦 NuGet Package: [RulesEngine](https://www.nuget.org/packages/RulesEngine/)

## Tech Stack

### Frontend
- **React** + **TypeScript** (Vite)
- **React Hook Form** + **Zod** validation
- **React Router** for navigation
- **CSS** for styling

### Backend
- **Node.js** + **Express** + **TypeScript**
- **Zod** for schema validation
- **File-based storage** (JSON files in `./workflows` directory)

## Features

### Backend (REST API)
- **GET** `/api/workflows` - List all workflow files
- **GET** `/api/workflows/:name` - Get a specific workflow
- **POST** `/api/workflows` - Create a new workflow
- **PUT** `/api/workflows/:name` - Update an existing workflow
- **DELETE** `/api/workflows/:name` - Delete a workflow

All endpoints include:
- Zod schema validation
- Meaningful error messages
- Proper HTTP status codes (200, 201, 400, 404, 409, 500)
- Filesystem-safe filename sanitization

### Frontend
- **List Page**: View all workflows with search/filter functionality
- **Create Page**: Form to build a new workflow with:
  - Workflow name
  - Multiple rules (add/remove)
  - Rule properties: name, expression, type, enabled, error message, operator
  - Local parameters (add/remove rows)
  - Actions (OnSuccess/OnFailure)
- **Edit Page**: Modify existing workflows
- **Delete**: Confirmation dialog before deletion
- **Toast notifications**: Success/error alerts
- **Pre-filled defaults**: Sensible default values for new fields

## JSON Structure

Each workflow file contains an array with a single workflow object compatible with Microsoft Rules Engine format:

```json
[
  {
    "WorkflowName": "basicWorkflow",
    "Rules": [
      {
        "RuleName": "simpleCalculation",
        "Expression": "true",
        "RuleExpressionType": "LambdaExpression",
        "Actions": {
          "OnSuccess": {
            "Name": "OutputExpression",
            "Context": {
              "Expression": "input.value1 * input.value2"
            }
          }
        }
      }
    ]
  }
]
```

## Installation

### Prerequisites
- Node.js 18+ and npm

### Quick Start

1. **Clone or navigate to the project directory**

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

   Or install separately:
   ```bash
   cd server
   npm install
   cd ../client
   npm install
   ```

3. **Run the application**
   ```bash
   # From the root directory
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:3001`
   - Frontend dev server on `http://localhost:3000`

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
workflow-manager/
├── server/
│   ├── src/
│   │   ├── index.ts                    # Express app entry point
│   │   ├── routes/
│   │   │   └── workflows.ts            # Workflow API routes
│   │   ├── services/
│   │   │   └── workflowStore.ts        # File I/O operations
│   │   └── validation/
│   │       └── workflowSchema.ts       # Zod schemas & types
│   ├── package.json
│   └── tsconfig.json
├── client/
│   ├── src/
│   │   ├── main.tsx                    # React entry point
│   │   ├── App.tsx                     # Main app component
│   │   ├── App.css                     # Global styles
│   │   ├── types.ts                    # TypeScript types & Zod schemas
│   │   ├── api.ts                      # API client functions
│   │   ├── pages/
│   │   │   ├── ListWorkflows.tsx       # List/search workflows
│   │   │   ├── CreateWorkflow.tsx      # Create new workflow
│   │   │   └── EditWorkflow.tsx        # Edit existing workflow
│   │   └── components/
│   │       ├── RuleEditor.tsx          # Rule editing component
│   │       ├── LocalParamsEditor.tsx   # Local params editor
│   │       └── ActionsEditor.tsx       # Actions editor
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
├── workflows/                          # JSON files stored here
├── package.json                        # Root package with scripts
└── README.md
```

## Development

### Running Separately

**Server only:**
```bash
cd server
npm run dev
```

**Client only:**
```bash
cd client
npm run dev
```

### Building for Production

```bash
npm run build
```

This compiles TypeScript for both server and client.

### Environment Variables

The server runs on port `3001` by default. You can override this:
```bash
PORT=4000 npm run dev:server
```

## API Examples

### Create a workflow
```bash
curl -X POST http://localhost:3001/api/workflows \
  -H "Content-Type: application/json" \
  -d '{
    "WorkflowName": "testWorkflow",
    "Rules": [{
      "RuleName": "testRule",
      "Expression": "true",
      "Actions": {
        "OnSuccess": {
          "Name": "OutputExpression",
          "Context": { "Expression": "result" }
        }
      }
    }]
  }'
```

### List all workflows
```bash
curl http://localhost:3001/api/workflows
```

### Get a specific workflow
```bash
curl http://localhost:3001/api/workflows/testWorkflow
```

### Update a workflow
```bash
curl -X PUT http://localhost:3001/api/workflows/testWorkflow \
  -H "Content-Type: application/json" \
  -d '{ ... }'
```

### Delete a workflow
```bash
curl -X DELETE http://localhost:3001/api/workflows/testWorkflow
```

## Error Handling

- **400**: Validation errors (with detailed field-level messages)
- **404**: Workflow not found
- **409**: Duplicate workflow name
- **500**: Server errors

## Notes

- Workflow names are sanitized for filesystem safety (special characters replaced with `_`)
- Files are stored as `<WorkflowName>.json` in the `workflows/` directory
- The top-level file structure is an array (for consistency with Microsoft Rules Engine schema)
- Frontend treats each file as containing one workflow
- At least one rule is required per workflow
- TypeScript strict mode is enabled throughout
- JSON structure follows Microsoft Rules Engine workflow format specification

## License

MIT