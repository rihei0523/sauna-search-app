import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { StationData, searchStations } from '../services/stationData';

interface StationSuggestProps {
  value: string;
  onChange: (value: string, station?: StationData) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
}

export const StationSuggest: React.FC<StationSuggestProps> = ({
  value,
  onChange,
  placeholder = "駅名を入力してください",
  label,
  disabled = false
}) => {
  const [suggestions, setSuggestions] = useState<StationData[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isFocused, setIsFocused] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (value.length >= 1) {
      const results = searchStations(value, 8);
      setSuggestions(results);
      setShowSuggestions(results.length > 0 && isFocused);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
    setSelectedIndex(-1);
  }, [value, isFocused]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
  };

  const handleSuggestionClick = (station: StationData) => {
    onChange(station.name, station);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;
      
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    if (value.length >= 1) {
      const results = searchStations(value, 8);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    }
  };

  const handleBlur = () => {
    // 少し遅延させてクリックイベントを処理できるようにする
    setTimeout(() => {
      setIsFocused(false);
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }, 200);
  };

  // 選択されたアイテムにスクロール
  useEffect(() => {
    if (selectedIndex >= 0 && suggestionRefs.current[selectedIndex]) {
      suggestionRefs.current[selectedIndex]?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
    }
  }, [selectedIndex]);

  return (
    <Container>
      {label && <Label>{label}</Label>}
      <InputContainer>
        <Input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
        />
        
        {showSuggestions && suggestions.length > 0 && (
          <SuggestionsList>
            {suggestions.map((station, index) => (
              <SuggestionItem
                key={station.id}
                ref={el => { suggestionRefs.current[index] = el; }}
                onClick={() => handleSuggestionClick(station)}
                selected={index === selectedIndex}
              >
                <StationInfo>
                  <StationName>{station.name}</StationName>
                  <StationDetails>
                    <Prefecture>{station.prefecture}</Prefecture>
                    <Company>{station.company}</Company>
                  </StationDetails>
                </StationInfo>
                <LinesInfo>
                  {station.lines.slice(0, 2).map((line, lineIndex) => (
                    <LineTag key={lineIndex}>{line}</LineTag>
                  ))}
                  {station.lines.length > 2 && (
                    <MoreLines>+{station.lines.length - 2}</MoreLines>
                  )}
                </LinesInfo>
              </SuggestionItem>
            ))}
          </SuggestionsList>
        )}
        
        {showSuggestions && suggestions.length === 0 && value.length >= 1 && (
          <NoResults>
            <NoResultsText>該当する駅が見つかりません</NoResultsText>
            <NoResultsHint>駅名、路線名で検索してください</NoResultsHint>
          </NoResults>
        )}
      </InputContainer>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  position: relative;
  width: 100%;
`;

const Label = styled.label`
  display: block;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
`;

const InputContainer = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }

  &:disabled {
    background-color: #f9fafb;
    color: #6b7280;
    cursor: not-allowed;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const SuggestionsList = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  max-height: 300px;
  overflow-y: auto;
  z-index: 1000;
  margin-top: 4px;
`;

const SuggestionItem = styled.div<{ selected: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid #f3f4f6;
  background-color: ${props => props.selected ? '#f0f9ff' : 'white'};
  transition: background-color 0.2s;

  &:hover {
    background-color: #f0f9ff;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const StationInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const StationName = styled.div`
  font-weight: 600;
  color: #1f2937;
  font-size: 16px;
  margin-bottom: 2px;
`;

const StationDetails = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const Prefecture = styled.span`
  color: #6b7280;
  font-size: 12px;
`;

const Company = styled.span`
  color: #6b7280;
  font-size: 12px;
  &:before {
    content: '•';
    margin-right: 4px;
  }
`;

const LinesInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  max-width: 200px;
  justify-content: flex-end;
`;

const LineTag = styled.span`
  background: #e5e7eb;
  color: #4b5563;
  padding: 2px 6px;
  border-radius: 12px;
  font-size: 10px;
  white-space: nowrap;
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MoreLines = styled.span`
  color: #6b7280;
  font-size: 10px;
  font-weight: 500;
`;

const NoResults = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  padding: 16px;
  z-index: 1000;
  margin-top: 4px;
  text-align: center;
`;

const NoResultsText = styled.div`
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 4px;
`;

const NoResultsHint = styled.div`
  color: #9ca3af;
  font-size: 12px;
`;

export default StationSuggest;