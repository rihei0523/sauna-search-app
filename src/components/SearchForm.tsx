import React, { useState } from 'react';
import styled from 'styled-components';

interface SearchFormProps {
  onSearch: (filters: any) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [saunaTemp, setSaunaTemp] = useState('');
  const [coldBathTemp, setColdBathTemp] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location,
      sauna_temp: saunaTemp ? parseInt(saunaTemp) : null,
      cold_bath_temp: coldBathTemp ? parseInt(coldBathTemp) : null,
      max_price: maxPrice ? parseInt(maxPrice) : null,
    });
  };

  return (
    <FormContainer>
      <Title>サウナを検索</Title>
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <IconWrapper>
            📍
          </IconWrapper>
          <Input
            type="text"
            placeholder="地域・施設名で検索"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </InputGroup>

        <QuickFilterSection>
          <QuickFilterTitle>🎯 クイックフィルター</QuickFilterTitle>
          <QuickFilterButtons>
            <QuickFilterButton
              type="button"
              onClick={() => {
                setLocation('東京都');
                onSearch({
                  location: '東京都',
                  sauna_temp: saunaTemp ? parseInt(saunaTemp) : null,
                  cold_bath_temp: coldBathTemp ? parseInt(coldBathTemp) : null,
                  max_price: maxPrice ? parseInt(maxPrice) : null,
                });
              }}
            >
              🗼 東京都のサウナ
            </QuickFilterButton>
            <QuickFilterButton
              type="button"
              onClick={() => {
                onSearch({
                  location,
                  sauna_temp: 90,
                  cold_bath_temp: null,
                  max_price: maxPrice ? parseInt(maxPrice) : null,
                });
                setSaunaTemp('90');
              }}
            >
              🔥 高温サウナ (90℃以上)
            </QuickFilterButton>
            <QuickFilterButton
              type="button"
              onClick={() => {
                onSearch({
                  location,
                  sauna_temp: saunaTemp ? parseInt(saunaTemp) : null,
                  cold_bath_temp: 15,
                  max_price: maxPrice ? parseInt(maxPrice) : null,
                });
                setColdBathTemp('15');
              }}
            >
              ❄️ 極冷水風呂 (15℃以下)
            </QuickFilterButton>
          </QuickFilterButtons>
        </QuickFilterSection>

        <FilterRow>
          <FilterGroup>
            <Label>
              🌡️ サウナ温度
            </Label>
            <Input
              type="number"
              placeholder="℃"
              value={saunaTemp}
              onChange={(e) => setSaunaTemp(e.target.value)}
            />
          </FilterGroup>

          <FilterGroup>
            <Label>
              ❄️ 水風呂温度
            </Label>
            <Input
              type="number"
              placeholder="℃"
              value={coldBathTemp}
              onChange={(e) => setColdBathTemp(e.target.value)}
            />
          </FilterGroup>

          <FilterGroup>
            <Label>最大料金</Label>
            <Input
              type="number"
              placeholder="円"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </FilterGroup>
        </FilterRow>

        <SearchButton type="submit">
          🔍 検索
        </SearchButton>
      </Form>
    </FormContainer>
  );
};

const FormContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
`;

const Title = styled.h2`
  margin: 0 0 20px 0;
  color: #1e40af;
  font-size: 20px;
  text-align: center;
  font-weight: 600;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const IconWrapper = styled.div`
  position: absolute;
  left: 12px;
  color: #666;
  z-index: 1;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 12px 12px 40px;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }

  &::placeholder {
    color: #999;
  }
`;

const FilterRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #555;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const SearchButton = styled.button`
  background: #2563eb;
  color: white;
  border: none;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover {
    background: #1d4ed8;
  }
`;

const QuickFilterSection = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e2e8f0;
`;

const QuickFilterTitle = styled.h3`
  margin: 0 0 12px 0;
  font-size: 16px;
  color: #374151;
  font-weight: 600;
`;

const QuickFilterButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const QuickFilterButton = styled.button`
  background: #fff;
  color: #64748b;
  border: 1px solid #cbd5e1;
  padding: 8px 16px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    background: #f1f5f9;
    border-color: #2563eb;
    color: #2563eb;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
  }
`;

export default SearchForm;