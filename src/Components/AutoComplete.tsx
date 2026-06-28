import { useCallback, useEffect, useState } from 'react';
import Input from './Input';
import Suggestions from './Suggestions';
import useDebounce from '../hooks/useDebounce';

type AutoCompleteId = { id: number };

type AutoCompleteProps<T> = {
  fetchRecords: (searchText: string, abortSignal: AbortSignal) => Promise<T[]>;
  dataKey: string;
  placeholder: string;
  onSuggestionSelect?: (value: string) => void;
};

export default function AutoComplete<T extends AutoCompleteId>({
  fetchRecords,
  dataKey,
  placeholder,
}: AutoCompleteProps<T>) {
  let controller: AbortController;
  const [suggestions, setSuggestions] = useState<T[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState('');
  const [searchedText, setSearchedText] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const cache = new Map<string, T[]>();

  const handleInputChange = useCallback(async (text: string) => {
    const searchedText = text.toLowerCase();
    if (cache.has(searchedText)) {
      setSearchedText(text);
      setSuggestions(cache.get(searchedText));
      return;
    }
    try {
      controller?.abort();
      controller = new AbortController();
      setLoading(true);
      setError(false);
      const res = await fetchRecords(text, controller.signal);
      setSearchedText(searchedText);
      setLoading(false);
      setSuggestions(res);
      cache.set(searchedText, res);
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('Previous autocomplete request canceled');
        return;
      }
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDebouncedInputChange = useDebounce(handleInputChange, 300);

  const handleSuggestionClick = useCallback(
    (text: string) => {
      setSelectedSuggestion(text);
      setIsOpen(false);
    },
    [setSelectedSuggestion, setIsOpen]
  );

  const handleInputClear = useCallback(() => {
    setSuggestions([]);
    setSelectedSuggestion('');
    handleInputChange('');
    setError(false);
  }, [setSuggestions, setSelectedSuggestion, handleInputChange]);

  // Call the Initial Data
  useEffect(() => {
    handleInputChange('');
  }, []);




  return (
    <div className="autocomplete-wrapper">
      <span>Autocomplete Example</span>
      <div className="autocomplete-content">
        <Input
          value={selectedSuggestion}
          placeholder={placeholder}
          onChange={handleDebouncedInputChange}
          onClear={handleInputClear}
          minInputLen={3}
          isError={isError}
          isLoading={isLoading}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
        />
        <Suggestions
          data={suggestions}
          dataKey={dataKey}
          isError={isError}
          searchedText={searchedText}
          onSuggestionClick={handleSuggestionClick}
          isOpen={isOpen}
          onCancel={() => setIsOpen(false)}
        />
      </div>
    </div>
  );
}
