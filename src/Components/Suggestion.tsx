import { memo, useEffect, useRef } from 'react';
import useWhyDidYouUpdate from '../hooks/useWhyDidYouUpdate';

type SuggestionProp = {
  title: string;
  onClick: (title: string) => void;
  searchedText: string;
  active: boolean;
  index: number;
  onMouseEnter: (index: number) => void;
};

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query) return <span>{text}</span>;

  const index = text.toLowerCase().indexOf(query.toLowerCase());

  const starting = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const end = text.slice(index + query.length);

  return (
    <span>
      <span>{starting}</span>
      <strong>{match}</strong>
      <span>{end}</span>
    </span>
  );
}

const Suggestion = memo(function Suggestion(props: SuggestionProp) {
  const suggestionRef = useRef<HTMLDivElement | null>(null);
  const { title, onClick, searchedText, active, index, onMouseEnter } = props;

  useWhyDidYouUpdate('Suggestion Component', props);

  const handleSuggestionClick = () => {
    onClick(title);
  };

  const handleMouseEnter = () => {
    onMouseEnter(index);
  };

  useEffect(() => {
    if (active) {
      suggestionRef.current.scrollIntoView({
        block: 'nearest',
      });
    }
  }, [active]);

  return (
    <div
      ref={suggestionRef}
      role="option"
      onMouseEnter={handleMouseEnter}
      className={`autocomplete-suggestion ${active ? 'suggestion-active' : ''}`}
      onMouseDown={handleSuggestionClick}
    >
      <HighlightText text={title} query={searchedText} />
    </div>
  );
});

export default Suggestion;
