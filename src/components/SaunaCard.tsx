import React from 'react';
import styled from 'styled-components';
import { FaThermometerHalf, FaSnowflake, FaStar, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { Sauna } from '../types';

interface SaunaCardProps {
  sauna: Sauna;
  onClick: () => void;
}

const SaunaCard: React.FC<SaunaCardProps> = ({ sauna, onClick }) => {
  const mainSaunaRoom = sauna.facilities.sauna_rooms[0];
  const mainColdBath = sauna.facilities.cold_baths[0];
  const mainImage = sauna.images.exterior[0] || sauna.images.interior[0] || '/placeholder-sauna.jpg';

  return (
    <Card onClick={onClick}>
      <ImageContainer>
        <Image src={mainImage} alt={sauna.name} />
        <RatingBadge>
          <FaStar /> {sauna.ratings.overall.toFixed(1)}
        </RatingBadge>
      </ImageContainer>
      
      <Content>
        <Header>
          <Name>{sauna.name}</Name>
          <Price>¥{sauna.pricing.adult.toLocaleString()}</Price>
        </Header>
        
        <Address>
          <FaMapMarkerAlt /> {sauna.address}
        </Address>
        
        <Features>
          {mainSaunaRoom && (
            <Feature>
              <FaThermometerHalf />
              サウナ {mainSaunaRoom.temperature}℃
            </Feature>
          )}
          {mainColdBath && (
            <Feature>
              <FaSnowflake />
              水風呂 {mainColdBath.temperature}℃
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
            <FaPhone /> {sauna.contact.phone}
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

const ImageContainer = styled.div`
  position: relative;
  height: 200px;
  overflow: hidden;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const RatingBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  color: #ff6b35;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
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

const Name = styled.h3`
  margin: 0;
  font-size: 20px;
  color: #333;
  font-weight: 700;
`;

const Price = styled.div`
  color: #4a90e2;
  font-size: 18px;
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
  background: #f0f4f8;
  color: #4a90e2;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const MoreAmenities = styled.span`
  background: #e1e5e9;
  color: #666;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #e1e5e9;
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