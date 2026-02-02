# Testing Guide

## Manual Testing Checklist

### 1. List Workflows Page

- [ ] Navigate to `http://localhost:3000`
- [ ] Verify the sample workflow "impliedLossCost" appears in the list
- [ ] Test search functionality by typing "implied" in the search box
- [ ] Verify the workflow is filtered correctly
- [ ] Clear search and verify all workflows appear again

### 2. View/Edit Workflow

- [ ] Click "Edit" button on the impliedLossCost workflow
- [ ] Verify all fields are populated correctly:
  - WorkflowName: impliedLossCost
  - Rule #1 details loaded
  - Local parameters displayed
  - Actions (OnSuccess) displayed
- [ ] Try modifying the Expression field
- [ ] Click "Update Workflow"
- [ ] Verify success message appears
- [ ] Navigate back to list page

### 3. Create New Workflow

- [ ] Click "Create New Workflow" button
- [ ] Fill in WorkflowName: "testWorkflow"
- [ ] Fill in Rule #1:
  - RuleName: "testRule"
  - Expression: "true"
  - Keep defaults for other fields
- [ ] Fill in OnSuccess Action:
  - Name: "OutputExpression" (default)
  - Expression: "result.value"
- [ ] Click "Create Workflow"
- [ ] Verify redirect to list page
- [ ] Verify new workflow appears in the list
- [ ] Check `workflows/` folder for `testWorkflow.json` file

### 4. Add/Remove Rules

- [ ] Click "Create New Workflow"
- [ ] Click "+ Add Rule" button
- [ ] Verify Rule #2 appears
- [ ] Fill in basic details for Rule #2
- [ ] Click "Remove Rule" on Rule #2
- [ ] Verify only Rule #1 remains
- [ ] Try to remove Rule #1 (should show alert: "At least one rule is required")

### 5. Local Parameters

- [ ] In a workflow form (Create or Edit)
- [ ] Click "+ Add Parameter" under Local Parameters
- [ ] Fill in:
  - Name: "param1"
  - Expression: "value * 2"
- [ ] Click "+ Add Parameter" again
- [ ] Add second parameter
- [ ] Click "Remove" on the first parameter
- [ ] Verify parameter is removed
- [ ] Save the workflow

### 6. Actions - OnFailure (Optional)

- [ ] In a workflow form
- [ ] Scroll to Actions section
- [ ] Note that OnFailure is optional
- [ ] Fill in OnFailure fields:
  - Name: "FailureAction"
  - Expression: "error.message"
  - Message: "Rule validation failed"
- [ ] Save and verify

### 7. Delete Workflow

- [ ] From the list page, click "Delete" on a workflow
- [ ] Verify confirmation modal appears
- [ ] Click "Cancel" - modal should close
- [ ] Click "Delete" again
- [ ] Click "Delete" in modal
- [ ] Verify success message appears
- [ ] Verify workflow is removed from list
- [ ] Check `workflows/` folder - file should be deleted

### 8. Validation Testing

#### Test 1: Empty WorkflowName
- [ ] Create new workflow
- [ ] Leave WorkflowName empty
- [ ] Try to submit
- [ ] Verify error: "WorkflowName is required"

#### Test 2: Empty RuleName
- [ ] Create new workflow
- [ ] Fill WorkflowName but leave RuleName empty
- [ ] Try to submit
- [ ] Verify error: "RuleName is required"

#### Test 3: Empty Expression
- [ ] Create new workflow
- [ ] Leave Expression empty
- [ ] Try to submit
- [ ] Verify error: "Expression is required"

#### Test 4: Duplicate WorkflowName
- [ ] Create workflow with name "duplicate"
- [ ] Create another workflow with name "duplicate"
- [ ] Verify error: "Workflow already exists" (409 status)

### 9. Search and Filter

- [ ] Create several workflows with different names
- [ ] Test search with partial matches
- [ ] Test search with case-insensitive matching
- [ ] Test search with no results
- [ ] Verify "No workflows found" message appears

### 10. Navigation

- [ ] Click "Workflows" in navigation
- [ ] Verify navigation to list page
- [ ] Click "Create New" in navigation
- [ ] Verify navigation to create page
- [ ] Click "← Back to List" button
- [ ] Verify navigation back to list

## API Testing with cURL

### List Workflows
```bash
curl http://localhost:3001/api/workflows
```

### Get Specific Workflow
```bash
curl http://localhost:3001/api/workflows/impliedLossCost
```

### Create Workflow
```bash
curl -X POST http://localhost:3001/api/workflows \
  -H "Content-Type: application/json" \
  -d '{
    "WorkflowName": "apiTestWorkflow",
    "Rules": [{
      "RuleName": "apiTestRule",
      "Expression": "true",
      "Actions": {
        "OnSuccess": {
          "Name": "OutputExpression",
          "Context": { "Expression": "test.result" }
        }
      }
    }]
  }'
```

### Update Workflow
```bash
curl -X PUT http://localhost:3001/api/workflows/apiTestWorkflow \
  -H "Content-Type: application/json" \
  -d '{
    "WorkflowName": "apiTestWorkflowUpdated",
    "Rules": [{
      "RuleName": "updatedRule",
      "Expression": "false",
      "Actions": {
        "OnSuccess": {
          "Name": "OutputExpression",
          "Context": { "Expression": "updated.result" }
        }
      }
    }]
  }'
```

### Delete Workflow
```bash
curl -X DELETE http://localhost:3001/api/workflows/apiTestWorkflow
```

### Test Validation Error (Empty WorkflowName)
```bash
curl -X POST http://localhost:3001/api/workflows \
  -H "Content-Type: application/json" \
  -d '{
    "WorkflowName": "",
    "Rules": []
  }'
```

Expected: 400 Bad Request with validation errors

### Test Duplicate (409 Conflict)
```bash
# First, create a workflow
curl -X POST http://localhost:3001/api/workflows \
  -H "Content-Type: application/json" \
  -d '{
    "WorkflowName": "duplicate",
    "Rules": [{
      "RuleName": "rule1",
      "Expression": "true",
      "Actions": {
        "OnSuccess": {
          "Name": "OutputExpression",
          "Context": { "Expression": "result" }
        }
      }
    }]
  }'

# Try to create again with same name
curl -X POST http://localhost:3001/api/workflows \
  -H "Content-Type: application/json" \
  -d '{
    "WorkflowName": "duplicate",
    "Rules": [{
      "RuleName": "rule2",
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

Expected: 409 Conflict

### Test 404 Not Found
```bash
curl http://localhost:3001/api/workflows/nonExistentWorkflow
```

Expected: 404 Not Found

## Edge Cases to Test

1. **Special characters in WorkflowName**: Try names with spaces, dots, slashes
2. **Very long expressions**: Test with large text blocks
3. **Multiple rules**: Create workflow with 5+ rules
4. **Many local parameters**: Add 10+ parameters to a rule
5. **Rapid create/delete**: Create and immediately delete workflows
6. **Browser refresh**: Refresh page during form editing (data should be lost)
7. **Multiple tabs**: Open app in multiple browser tabs

## Performance Testing

1. Create 50+ workflows
2. Test search performance
3. Test list rendering performance
4. Test file I/O performance on server

## Browser Compatibility

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Edge
- [ ] Safari (if available)

## Success Criteria

All tests should pass with:
✅ No console errors
✅ Proper validation messages
✅ Correct HTTP status codes
✅ Files created/updated/deleted correctly
✅ UI responsive and intuitive
✅ No TypeScript errors
