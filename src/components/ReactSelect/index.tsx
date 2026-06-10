import Select, { type Props } from 'react-select';
import { darkSelectStylesWithError, type SelectOption } from './selectTheme';

interface ReactSelectProps extends Omit<Props<SelectOption, false>, 'styles'> {
  label?: string;
  error?: string;
}

function ReactSelect({ label, error, ...props }: ReactSelectProps) {
  return (
    <div className="form-control">
      {label && (
        <label className="label pb-1">
          <span className="label-text text-slate-300 text-xs font-medium">{label}</span>
        </label>
      )}
      <Select<SelectOption, false> styles={darkSelectStylesWithError(!!error)} {...props} />
      {error && (
        <p className="text-xs mt-1 ml-1" style={{ color: '#f87171' }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default ReactSelect;
