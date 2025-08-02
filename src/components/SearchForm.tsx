import React, { useState } from 'react';
import styled from 'styled-components';
import { FaSearch, FaMapMarkerAlt, FaThermometerHalf, FaSnowflake } from 'react-icons/fa';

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
            <FaMapMarkerAlt />
          </IconWrapper>
          <Input
            type="text"
            placeholder="地域・施設名で検索"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </InputGroup>

        <FilterRow>
          <FilterGroup>
            <Label>
              <FaThermometerHalf /> サウナ温度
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
              <FaSnowflake /> 水風呂温度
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
          <FaSearch /> 検索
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
  color: #333;
  font-size: 24px;
  text-align: center;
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
    border-color: #4a90e2;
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
  background: linear-gradient(45deg, #4a90e2, #357abd);
  color: white;
  border: none;
  padding: 16px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 0.2s;

  &:hover {
    background: linear-gradient(45deg, #357abd, #2a5d8a);
  }

  &:active {
    transform: translateY(1px);
  }
`;

export default SearchForm;