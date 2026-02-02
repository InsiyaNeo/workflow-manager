import { Control, useFormContext } from 'react-hook-form';
import { Workflow } from '../types';
import LocalParamsEditor from './LocalParamsEditor';
import ActionsEditor from './ActionsEditor';

interface RuleEditorProps {
  ruleIndex: number;
  control: Control<Workflow>;
  onRemove: () => void;
}

export default function RuleEditor({ ruleIndex, control, onRemove }: RuleEditorProps) {
  const { register, formState: { errors } } = useFormContext<Workflow>();

  return (
    <div className="rule-card">
      <div className="rule-card-header">
        <h3>Rule #{ruleIndex + 1}</h3>
        <button
          type="button"
          onClick={onRemove}
          className="btn btn-danger"
        >
          Remove Rule
        </button>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Rule Name *</label>
          <input
            {...register(`Rules.${ruleIndex}.RuleName` as const)}
            placeholder="Enter rule name"
          />
          {errors.Rules?.[ruleIndex]?.RuleName && (
            <div className="form-error">{errors.Rules[ruleIndex].RuleName!.message}</div>
          )}
        </div>

        <div className="form-group">
          <label>Rule Expression Type</label>
          <input
            {...register(`Rules.${ruleIndex}.RuleExpressionType` as const)}
            placeholder="LambdaExpression"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Expression *</label>
        <textarea
          {...register(`Rules.${ruleIndex}.Expression` as const)}
          placeholder="Enter rule expression"
          rows={3}
        />
        {errors.Rules?.[ruleIndex]?.Expression && (
          <div className="form-error">{errors.Rules[ruleIndex].Expression!.message}</div>
        )}
      </div>      <div className="form-row">
        <div className="form-group">
          <label>Operator</label>
          <select {...register(`Rules.${ruleIndex}.Operator` as const)}>
            <option value="None">None</option>
            <option value="And">And</option>
            <option value="Or">Or</option>
          </select>
        </div>

        <div className="form-group">
          <div className="checkbox-group">
            <input
              type="checkbox"
              {...register(`Rules.${ruleIndex}.Active` as const)}
              id={`active-${ruleIndex}`}
            />
            <label htmlFor={`active-${ruleIndex}`}>Active</label>
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>Error Message (Optional)</label>
        <input
          {...register(`Rules.${ruleIndex}.ErrorMessage` as const)}
          placeholder="Custom error message"
        />
      </div>

      <LocalParamsEditor ruleIndex={ruleIndex} control={control} />
      <ActionsEditor ruleIndex={ruleIndex} control={control} />
    </div>
  );
}
