import React from 'react';
import styled from 'styled-components';
import { Sauna } from '../types';

interface SaunaCardProps {
  sauna: Sauna;
  onClick: () => void;
}

const SaunaCard: React.FC<SaunaCardProps> = ({ sauna, onClick }) => {
  const mainSaunaRoom = sauna.facilities.sauna_rooms[0];
  const mainColdBath = sauna.facilities.cold_baths[0];

  return (
    <Card onClick={onClick}>
      <Content>
        <Header>
          <Name>{sauna.name}</Name>
          <HeaderRight>
            <Rating>⭐ {sauna.ratings.overall.toFixed(1)}</Rating>
            <Price>¥{sauna.pricing.adult.toLocaleString()}</Price>
          </HeaderRight>
        </Header>
        
        <Address>
          📍 {sauna.address}
        </Address>
        
        <Features>
          {mainSaunaRoom && (
            <Feature>
              🌡️ サウナ {mainSaunaRoom.temperature}℃
            </Feature>
          )}
          {mainColdBath && (
            <Feature>
              ❄️ 水風呂 {mainColdBath.temperature}℃
            </Feature>
          )}
        </Features>
        
        <Amenities>
          {sauna.amenities.slice(0, 3).map((amenity, index) => (
            <Amenity key={index}>{amenity}</Amenity>
          ))}
          {sauna.amenities.length > 3 && (
            <MoreAmenities>+{sauna.amenities.length - 3}つ</MoreAmenities>
          )}
        </Amenities>
        
        <Footer>
          <Contact>
            📞 {sauna.contact.phone}
          </Contact>
          <ReviewCount>{sauna.ratings.review_count}件のレビュー</ReviewCount>
        </Footer>
      </Content>
    </Card>
  );
};

const Card = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const Content = styled.div`
  padding: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 8px;
`;

const HeaderRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
`;

const Rating = styled.div`
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
`;

const Name = styled.h3`
  margin: 0;
  font-size: 18px;
  color: #1e40af;
  font-weight: 600;
`;

const Price = styled.div`
  color: #2563eb;
  font-size: 16px;
  font-weight: 600;
`;

const Address = styled.div`
  color: #666;
  font-size: 14px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Features = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
`;

const Feature = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #555;
  font-size: 14px;
  font-weight: 500;
`;

const Amenities = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const Amenity = styled.span`
  background: #dbeafe;
  color: #2563eb;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const MoreAmenities = styled.span`
  background: #f1f5f9;
  color: #64748b;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
`;

const Contact = styled.div`
  color: #666;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const ReviewCount = styled.div`
  color: #999;
  font-size: 12px;
`;

export default SaunaCard;