import { Control, useFormContext } from 'react-hook-form';
import { Workflow } from '../types';

interface ActionsEditorProps {
  ruleIndex: number;
  control: Control<Workflow>;
}

export default function ActionsEditor({ ruleIndex }: ActionsEditorProps) {
  const { register, formState: { errors } } = useFormContext<Workflow>();

  return (
    <div className="actions-section">
      <h4>Actions</h4>
      
      {/* OnSuccess */}
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
        <h5 style={{ marginBottom: '10px', color: '#2e7d32' }}>On Success</h5>
        <div className="form-group">
          <label>Name</label>
          <input
            {...register(`Rules.${ruleIndex}.Actions.OnSuccess.Name` as const)}
            placeholder="OutputExpression"
          />
          {errors.Rules?.[ruleIndex]?.Actions?.OnSuccess?.Name && (
            <div className="form-error">
              {errors.Rules[ruleIndex].Actions!.OnSuccess!.Name!.message}
            </div>
          )}
        </div>
        <div className="form-group">
          <label>Expression</label>
          <textarea
            {...register(`Rules.${ruleIndex}.Actions.OnSuccess.Context.Expression` as const)}
            placeholder="Output expression"
            rows={3}
          />
          {errors.Rules?.[ruleIndex]?.Actions?.OnSuccess?.Context?.Expression && (
            <div className="form-error">
              {errors.Rules[ruleIndex].Actions!.OnSuccess!.Context!.Expression!.message}
            </div>
          )}
        </div>
      </div>

      {/* OnFailure */}
      <div style={{ padding: '15px', backgroundColor: '#ffebee', borderRadius: '4px' }}>
        <h5 style={{ marginBottom: '10px', color: '#c62828' }}>On Failure (Optional)</h5>
        
        <div className="form-group">
          <label>Name (Optional)</label>
          <input
            {...register(`Rules.${ruleIndex}.Actions.OnFailure.Name` as const)}
            placeholder="Failure action name"
          />
          {errors.Rules?.[ruleIndex]?.Actions?.OnFailure?.Name && (
            <div className="form-error">
              {errors.Rules[ruleIndex].Actions!.OnFailure!.Name!.message}
            </div>
          )}
        </div>
        <div className="form-group">
          <label>Expression (Optional)</label>
          <textarea
            {...register(`Rules.${ruleIndex}.Actions.OnFailure.Context.Expression` as const)}
            placeholder="Failure expression"
            rows={2}
          />
        </div>
        <div className="form-group">
          <label>Message (Optional)</label>
          <input
            {...register(`Rules.${ruleIndex}.Actions.OnFailure.Context.Message` as const)}
            placeholder="Error message"
          />
        </div>
      </div>
    </div>
  );
}
