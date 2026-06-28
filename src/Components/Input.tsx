import {
  useCallback,
  useEffect,
  useState,
  type BaseSyntheticEvent,
} from 'react';
import { CircleX, AlertTriangle } from 'lucide-react';
import { ClipLoader } from 'react-spinners';

type InputProps = {
  placeholder: string;
  onChange: (value: string) => void;
  minInputLen: number;
  value: string;
  onClear: () => void;
  isLoading: boolean;
  isError: boolean;
};

export default function Input({
  placeholder,
  onChange,
  minInputLen = 3,
  value,
  onClear,
  isLoading,
  isError,
}: InputProps) {
  const [inputValue, setInputValue] = useState(value);
  const isClearBtn = Boolean(inputValue);

  const handleChange = useCallback(
    (event: BaseSyntheticEvent) => {
      const text = event.target.value.trim();
      const len = text.length;
      setInputValue(text);
      if (len === 0) return onChange('');
      if (text.length > minInputLen) onChange(text);
    },
    [onChange]
  );

  const handleClear = useCallback(() => {
    setInputValue('');
    onClear();
  }, [onClear, setInputValue]);

  /*
    Setting the Value when user selects an suggestion
  */
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  return (
    <div className="autocomplete-input">
      <input
        value={inputValue}
        type="text"
        placeholder={placeholder}
        onChange={handleChange}
      />
      <div style={{ display: 'flex', gap: '5px' }}>
        {isLoading ? (
          <ClipLoader
            color={'#000'}
            size={15}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        ) : null}
        {isError ? <AlertTriangle className="error" size={15} /> : null}
        {isClearBtn ? (
          <CircleX size={15} className="icon" onClick={handleClear} />
        ) : null}
      </div>
    </div>
  );
}
