import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type BaseSyntheticEvent,
} from 'react';
import { CircleX, AlertTriangle } from 'lucide-react';
import { ClipLoader } from 'react-spinners';

type InputProps = {
  placeholder: string;
  minInputLen: number;
  value: string;
  isLoading: boolean;
  isError: boolean;
  onChange: (value: string) => void;
  onClear: () => void;
  onFocus: () => void;
  onBlur: () => void;
};

export default function Input({
  placeholder,
  onChange,
  minInputLen = 3,
  value,
  onClear,
  isLoading,
  isError,
  onFocus,
  onBlur
}: InputProps) {
  const [inputValue, setInputValue] = useState(value);
  const isClearBtn = Boolean(inputValue);
  const inputRef = useRef<HTMLInputElement>(null);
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

  const handleFocus = () => {
    onFocus();
  }

  const handleBlur = () => {
    onBlur();
  }

  /*
    Setting the Value when user selects an suggestion
  */
  useEffect(() => {
    if (!inputRef.current) return;
    inputRef.current.blur();
    setInputValue(value);
  }, [value]);

  return (
    <div className="autocomplete-input">
      <input
        ref={inputRef}
        value={inputValue}
        type="text"
        aria-labels={placeholder}
        placeholder={placeholder}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        role={'combobox'}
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
