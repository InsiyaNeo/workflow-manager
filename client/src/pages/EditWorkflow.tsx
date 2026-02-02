import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams } from 'react-router-dom';
import { WorkflowSchema, Workflow } from '../types';
import { fetchWorkflow, updateWorkflow } from '../api';
import RuleEditor from '../components/RuleEditor';
import { useState, useEffect } from 'react';

export default function EditWorkflow() {
  const navigate = useNavigate();
  const { name } = useParams<{ name: string }>();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showJsonPreview, setShowJsonPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const methods = useForm<Workflow>({
    resolver: zodResolver(WorkflowSchema),
  });
  const { register, control, handleSubmit, formState: { errors }, reset, watch } = methods;
    const { fields, append, remove } = useFieldArray({
    control,
    name: 'Rules',
  });

  const currentData = watch();
  const cleanWorkflowData = (data: Workflow) => {
    const cleaned = JSON.parse(JSON.stringify(data));
    
    cleaned.Rules = cleaned.Rules.map((rule: any) => {
      // Remove empty ErrorMessage
      if (rule.ErrorMessage === '') {
        delete rule.ErrorMessage;
      }
      
      // Remove Operator if it's "None"
      if (rule.Operator === 'None') {
        delete rule.Operator;
      }
      
      // Remove Active if it's true (default value)
      if (rule.Active === true) {
        delete rule.Active;
      }
      
      // Clean OnFailure
      if (rule.Actions.OnFailure) {
        // Remove empty Message from OnFailure Context
        if (rule.Actions.OnFailure.Context?.Message === '') {
          delete rule.Actions.OnFailure.Context.Message;
        }
        
        // Remove Context if it's empty or only has empty values
        if (rule.Actions.OnFailure.Context && 
            Object.keys(rule.Actions.OnFailure.Context).length === 0) {
          delete rule.Actions.OnFailure.Context;
        }
        
        // Remove OnFailure if it's empty or only has empty/undefined Name
        if (!rule.Actions.OnFailure.Name || rule.Actions.OnFailure.Name === '') {
          delete rule.Actions.OnFailure;
        }
      }
      
      return rule;
    });
    
    return cleaned;
  };

  const downloadJson = () => {
    const cleanedData = cleanWorkflowData(currentData);
    const dataStr = JSON.stringify([cleanedData], null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentData.WorkflowName || 'workflow'}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  const copyToClipboard = async () => {
    const cleanedData = cleanWorkflowData(currentData);
    const dataStr = JSON.stringify([cleanedData], null, 2);
    try {
      await navigator.clipboard.writeText(dataStr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert('Failed to copy to clipboard');
    }
  };

  useEffect(() => {
    if (name) {
      loadWorkflow();
    }
  }, [name]);

  const loadWorkflow = async () => {
    try {
      setLoading(true);
      setError(null);
      const workflow = await fetchWorkflow(name!);
      reset(workflow);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: Workflow) => {
    try {
      setSubmitting(true);
      setError(null);
      await updateWorkflow(name!, data);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };
  const addRule = () => {
    append({
      RuleName: '',
      Expression: '',
      RuleExpressionType: 'LambdaExpression',
      Active: true,
      ErrorMessage: '',
      Operator: 'None',
      LocalParams: [],
      Actions: {
        OnSuccess: {
          Name: 'OutputExpression',
          Context: {
            Expression: '',
          },
        },
      },
    });
  };

  if (loading) {
    return <div className="loading">Loading workflow...</div>;
  }

  return (
    <div>
      <div className="flex-between mb-20">
        <h2>Edit Workflow</h2>
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          ← Back to List
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="card">
            <div className="form-group">
              <label>Workflow Name *</label>
              <input
                {...register('WorkflowName')}
                placeholder="Enter workflow name"
              />
              {errors.WorkflowName && (
                <div className="form-error">{errors.WorkflowName.message}</div>
              )}
            </div>
          </div>

          <h3 style={{ marginBottom: '20px' }}>Rules</h3>
          
          {fields.map((field, index) => (
            <RuleEditor
              key={field.id}
              ruleIndex={index}
              control={control}
              onRemove={() => {
                if (fields.length > 1) {
                  remove(index);
                } else {
                  alert('At least one rule is required');
                }
              }}
            />
          ))}

          <button
            type="button"
            onClick={addRule}
            className="btn btn-secondary mb-20"
          >
            + Add Rule
          </button>          <div className="card">
            <div className="flex gap-10">
              <button
                type="submit"
                className="btn btn-success"
                disabled={submitting}
              >
                {submitting ? 'Updating...' : 'Update Workflow'}
              </button>
              <button
                type="button"
                onClick={() => setShowJsonPreview(!showJsonPreview)}
                className="btn btn-secondary"
              >
                {showJsonPreview ? 'Hide JSON Preview' : 'Show JSON Preview'}
              </button>
              <button
                type="button"
                onClick={downloadJson}
                className="btn btn-secondary"
              >
                📥 Download JSON
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>          {showJsonPreview && (
            <div className="card" style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ margin: 0 }}>JSON Preview</h3>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="btn btn-secondary"
                  style={{ padding: '5px 15px', fontSize: '14px' }}
                >
                  {copied ? '✓ Copied!' : '📋 Copy JSON'}
                </button>
              </div>              <pre style={{ 
                backgroundColor: '#f5f5f5', 
                padding: '15px', 
                borderRadius: '4px', 
                overflow: 'auto',
                maxHeight: '400px',
                fontSize: '12px'
              }}>
                {JSON.stringify([cleanWorkflowData(currentData)], null, 2)}
              </pre>
            </div>
          )}
        </form>
      </FormProvider>
    </div>
  );
}
