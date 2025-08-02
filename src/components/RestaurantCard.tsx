import React from 'react';
import styled from 'styled-components';
import { FaStar, FaMapMarkerAlt, FaPhone, FaUtensils, FaWalking } from 'react-icons/fa';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onClick }) => {
  const mainImage = restaurant.images[0] || '/placeholder-restaurant.jpg';

  return (
    <Card onClick={onClick}>
      <ImageContainer>
        <Image src={mainImage} alt={restaurant.name} />
        <RatingBadge>
          <FaStar /> {restaurant.ratings.overall.toFixed(1)}
        </RatingBadge>
        <DistanceBadge>
          <FaWalking /> {Math.round(restaurant.distance_from_sauna)}m
        </DistanceBadge>
      </ImageContainer>
      
      <Content>
        <Header>
          <Name>{restaurant.name}</Name>
          <PriceRange>{restaurant.price_range}</PriceRange>
        </Header>
        
        <CuisineType>
          <FaUtensils /> {restaurant.cuisine_type}
        </CuisineType>
        
        <Address>
          <FaMapMarkerAlt /> {restaurant.address}
        </Address>
        
        <MenuHighlights>
          {restaurant.menu_highlights.slice(0, 2).map((item, index) => (
            <MenuItem key={index}>{item}</MenuItem>
          ))}
          {restaurant.menu_highlights.length > 2 && (
            <MoreItems>+{restaurant.menu_highlights.length - 2}品</MoreItems>
          )}
        </MenuHighlights>
        
        <Features>
          {restaurant.special_features.slice(0, 3).map((feature, index) => (
            <Feature key={index}>{feature}</Feature>
          ))}
        </Features>
        
        <Footer>
          <Contact>
            <FaPhone /> {restaurant.contact.phone}
          </Contact>
          <ReviewCount>{restaurant.ratings.review_count}件のレビュー</ReviewCount>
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
  height: 160px;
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

const DistanceBadge = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(74, 144, 226, 0.9);
  color: white;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Content = styled.div`
  padding: 16px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 8px;
`;

const Name = styled.h4`
  margin: 0;
  font-size: 18px;
  color: #333;
  font-weight: 600;
`;

const PriceRange = styled.div`
  color: #28a745;
  font-size: 14px;
  font-weight: 600;
`;

const CuisineType = styled.div`
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Address = styled.div`
  color: #666;
  font-size: 12px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const MenuHighlights = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
`;

const MenuItem = styled.span`
  background: #fff3cd;
  color: #856404;
  padding: 3px 6px;
  border-radius: 8px;
  font-size: 11px;
`;

const MoreItems = styled.span`
  background: #e1e5e9;
  color: #666;
  padding: 3px 6px;
  border-radius: 8px;
  font-size: 11px;
`;

const Features = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
`;

const Feature = styled.span`
  background: #d4edda;
  color: #155724;
  padding: 3px 6px;
  border-radius: 8px;
  font-size: 11px;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #e1e5e9;
`;

const Contact = styled.div`
  color: #666;
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const ReviewCount = styled.div`
  color: #999;
  font-size: 11px;
`;

export default RestaurantCard;