import { useCallback, useEffect, useState } from 'react';
import Suggestion from './Suggestion';
import { AlertTriangle } from 'lucide-react';

type SuggestionsProps<T> = {
  dataKey: string;
  data: T[];
  isError: boolean;
  onSuggestionClick: (title: string) => void;
  searchedText: string;
  isOpen: boolean;
  onCancel: () => void;
};

export default function Suggestions<T extends { id: number }>({
  data,
  dataKey,
  onSuggestionClick,
  isError,
  searchedText,
  isOpen,
  onCancel
}: SuggestionsProps<T>) {
  const isNoData = !data || data.length === 0;
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      const code = event.keyCode;
      switch (code) {
        case 13:
          const suggestion = data[activeIndex];
          if (!suggestion) return;
          onSuggestionClick(suggestion[dataKey]);
          setActiveIndex(0);
          break;
        case 40:
          if (data.length === 1) return;
          setActiveIndex((prev) => {
            if (prev === data.length - 1) return data.length - 1;
            return prev + 1;
          });
          break;
        case 38:
          if (data.length === 1) return;
          setActiveIndex((prev) => {
            if (prev === 0) return 0;
            return prev - 1;
          });
          break;
        case 27:
          onCancel();
          break;
        default:
          setActiveIndex(0);
      }
    };
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [activeIndex]);

  const handleOnMouseEnter = useCallback(
    (index: number) => {
      setActiveIndex(index);
    },
    [setActiveIndex]
  );

  return (
    <div className={`autocomplete-suggestions ${isOpen ? 'active' : ''}`} role="listbox">
      {isError ? (
        <div className="error alert">
          <AlertTriangle size={15} />
          Unable to fetch suggestions
        </div>
      ) : isNoData ? (
        <div style={{ padding: '10px', color: '#666' }}>
          <span style={{ fontSize: '14px', fontWeight: '400' }}>
            No Results to display !
          </span>
        </div>
      ) : (
        data.map((d, index) => {
          const title = d[dataKey];
          return (
            <Suggestion
              active={index === activeIndex}
              searchedText={searchedText}
              title={title}
              key={d.id}
              index={index}
              onClick={onSuggestionClick}
              onMouseEnter={handleOnMouseEnter}
            />
          );
        })
      )}
    </div>
  );
}
