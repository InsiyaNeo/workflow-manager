import { useFieldArray, Control, useFormContext } from 'react-hook-form';
import { Workflow } from '../types';

interface LocalParamsEditorProps {
  ruleIndex: number;
  control: Control<Workflow>;
}

export default function LocalParamsEditor({ ruleIndex, control }: LocalParamsEditorProps) {
  const { register, formState: { errors } } = useFormContext<Workflow>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `Rules.${ruleIndex}.LocalParams` as const,
  });

  return (
    <div className="local-params-list">
      <h4>Local Parameters</h4>
      {fields.map((field, index) => (
        <div key={field.id} className="local-param-row">
          <div className="form-group">
            <label>Name</label>
            <input
              {...register(`Rules.${ruleIndex}.LocalParams.${index}.Name` as const)}
              placeholder="Parameter name"
            />
            {errors.Rules?.[ruleIndex]?.LocalParams?.[index]?.Name && (
              <div className="form-error">
                {errors.Rules[ruleIndex].LocalParams![index]!.Name!.message}
              </div>
            )}
          </div>
          <div className="form-group">
            <label>Expression</label>
            <input
              {...register(`Rules.${ruleIndex}.LocalParams.${index}.Expression` as const)}
              placeholder="Parameter expression"
            />
            {errors.Rules?.[ruleIndex]?.LocalParams?.[index]?.Expression && (
              <div className="form-error">
                {errors.Rules[ruleIndex].LocalParams![index]!.Expression!.message}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => remove(index)}
            className="btn btn-danger"
            style={{ marginTop: '28px' }}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ Name: '', Expression: '' })}
        className="btn btn-secondary"
      >
        + Add Parameter
      </button>
    </div>
  );
}
